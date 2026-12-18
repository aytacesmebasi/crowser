(() => {
  'use strict';

  const SKIP_TEXT_RE = /^(skip to|jump to|ana içeriğe|içeriğe atla|menüyü aç|toggle|close|kapat|menu)$/i;
  const BAD_HREF_RE = /^(javascript:|mailto:|tel:|#$)/i;

  function cleanText(raw) {
    if (!raw) return '';
    return raw.replace(/\s+/g, ' ').trim();
  }

  function getSiteTitle(adapter) {
    if (adapter && adapter.name) return adapter.name;
    const og = document.querySelector('meta[property="og:site_name"]')?.content;
    if (og && og.trim().length >= 2 && og.trim().length <= 24) return og.trim();
    const host = window.location.hostname.replace(/^www\./i, '');
    const core = host.split('.')[0] || host;
    return core.charAt(0).toUpperCase() + core.slice(1);
  }

  function getFaviconUrl() {
    const selectors = [
      'link[rel="icon"][sizes*="32"]',
      'link[rel="shortcut icon"]',
      'link[rel="icon"]',
      'link[rel="apple-touch-icon"]'
    ];
    for (const sel of selectors) {
      const link = document.querySelector(sel);
      if (link && link.href) return link.href;
    }
    return `${window.location.origin}/favicon.ico`;
  }

  function isElementUsable(el) {
    if (!el || el.closest('#crowser-unified-host')) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return true;
  }

  function extractLinksFromElements(elements, maxItems = 22) {
    const seenLabels = new Set();
    const seenHrefs = new Set();
    const items = [];

    for (const el of elements) {
      if (!el || el.closest('#crowser-unified-host')) continue;
      const text = cleanText(el.innerText || el.textContent || el.getAttribute('aria-label') || el.getAttribute('title'));
      if (!text || text.length < 2 || text.length > 34) continue;
      if (SKIP_TEXT_RE.test(text)) continue;

      const labelKey = text.toLowerCase();
      if (seenLabels.has(labelKey)) continue;

      const hrefAttr = el.getAttribute('href') || '';
      const isRealLink = el.tagName === 'A' && hrefAttr && !BAD_HREF_RE.test(hrefAttr.trim());
      const resolvedHref = isRealLink ? el.href : null;

      // Avoid duplicating identical URLs unless it's a JS button
      if (resolvedHref) {
        const normUrl = resolvedHref.replace(/\/$/, '');
        // Skip pure homepage logo link since favicon pill already links to homepage
        const originNorm = window.location.origin.replace(/\/$/, '');
        if (normUrl === originNorm && items.length === 0 && text.length <= 4) continue;
        if (seenHrefs.has(normUrl)) continue;
        seenHrefs.add(normUrl);
      }

      // Check for nested dropdown sub-links (e.g. inside parent <li>)
      const children = [];
      const parentLi = el.closest('li');
      if (parentLi) {
        const subLinks = parentLi.querySelectorAll(':scope > ul a[href], :scope > div a[href]');
        const subSeen = new Set();
        for (const sub of subLinks) {
          if (sub === el) continue;
          const subText = cleanText(sub.textContent);
          if (!subText || subText.length < 2 || subText.length > 36) continue;
          const subKey = subText.toLowerCase();
          if (subSeen.has(subKey) || subKey === labelKey) continue;
          subSeen.add(subKey);
          children.push({
            label: subText,
            href: sub.href && !BAD_HREF_RE.test(sub.getAttribute('href') || '') ? sub.href : null,
            sourceEl: sub
          });
          if (children.length >= 12) break;
        }
      }

      const isActive =
        el.getAttribute('aria-current') === 'page' ||
        el.classList.contains('active') ||
        el.classList.contains('current') ||
        (resolvedHref && resolvedHref.replace(/\/$/, '') === window.location.href.split('#')[0].replace(/\/$/, ''));

      seenLabels.add(labelKey);
      items.push({
        label: text,
        href: resolvedHref,
        active: Boolean(isActive),
        sourceEl: el,
        children
      });

      if (items.length >= maxItems) break;
    }

    return items;
  }

  /**
   * Heuristic detector for any website without a curated adapter.
   * Finds top-of-page <header>, <nav>, [role="banner"], [role="navigation"], or fixed top bars.
   */
  function findHeuristicHeaders() {
    const candidates = new Set();
    const vw = window.innerWidth || 1280;

    // 1. Semantic header/nav tags near the top of the page
    const semantic = document.querySelectorAll('header, [role="banner"], nav, [role="navigation"]');
    for (const el of semantic) {
      if (!isElementUsable(el)) continue;
      if (el.closest('footer, aside, main article')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height < 28 || rect.height > 230) continue;
      if (rect.top < -20 || rect.top > 340) continue;
      if (rect.width < vw * 0.42) continue;

      const linkCount = el.querySelectorAll('a[href]').length;
      if (linkCount < 2) continue;
      candidates.add(el);
    }

    // 2. Fallback: direct children of body with fixed/sticky positioning at top
    if (candidates.size === 0) {
      const topEls = document.querySelectorAll('body > div, body > section, #app > div, #root > div, #__next > div');
      for (const el of topEls) {
        if (!isElementUsable(el)) continue;
        const style = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        if (rect.height < 36 || rect.height > 170) continue;
        if (rect.top < -5 || rect.top > 90) continue;
        if (rect.width < vw * 0.6) continue;
        if (style.position === 'fixed' || style.position === 'sticky' || rect.top <= 20) {
          const linkCount = el.querySelectorAll('a[href]').length;
          if (linkCount >= 3 && linkCount <= 45) {
            candidates.add(el);
          }
        }
      }
    }

    // Remove elements that are already contained inside another selected candidate
    const list = Array.from(candidates);
    return list.filter((el) => !list.some((other) => other !== el && other.contains(el)));
  }

  function findSearchInput(adapter, containers) {
    if (adapter && adapter.searchSelector) {
      const el = document.querySelector(adapter.searchSelector);
      if (el && !el.closest('#crowser-unified-host')) return el;
    }
    const searchSel = 'input[type="search"], input[name*="search" i], input[name="q"], input[placeholder*="search" i], input[placeholder*="ara" i], input[aria-label*="search" i], input[aria-label*="ara" i]';
    for (const c of containers) {
      const inp = c.querySelector(searchSel);
      if (inp) return inp;
    }
    return null;
  }

  /**
   * Main entry point: extracts site navigation, search input, and elements to hide.
   */
  window.CROWSER_EXTRACT = function extractSiteNavigation() {
    const host = window.location.hostname;
    const adapter = (window.CROWSER_ADAPTERS || []).find((a) => a.match(host)) || null;

    let items = [];
    let hideElements = [];
    let hideSelectors = [];
    let extraCSS = '';

    if (adapter) {
      hideSelectors = adapter.hideSelectors || [];
      extraCSS = adapter.extraCSS || '';

      // Collect elements from adapter nav selectors
      const matchedEls = [];
      for (const sel of adapter.navSelectors || []) {
        try {
          document.querySelectorAll(sel).forEach((el) => matchedEls.push(el));
        } catch (_) {}
      }
      items = extractLinksFromElements(matchedEls, 22);

      // Merge fallback items if dynamic extraction yielded too few (e.g. YouTube collapsed sidebar)
      if (items.length < 3 && Array.isArray(adapter.fallbackItems)) {
        const existing = new Set(items.map((i) => i.label.toLowerCase()));
        for (const fb of adapter.fallbackItems) {
          if (!existing.has(fb.label.toLowerCase())) {
            items.push({
              label: fb.label,
              href: fb.href,
              active: window.location.href.replace(/\/$/, '') === fb.href.replace(/\/$/, ''),
              sourceEl: null,
              children: []
            });
          }
        }
      }

      // Collect matched header DOM nodes for search lookup
      for (const sel of hideSelectors) {
        try {
          document.querySelectorAll(sel).forEach((el) => hideElements.push(el));
        } catch (_) {}
      }
    }

    // If no adapter OR adapter found too few items, run universal heuristic engine
    if (!adapter || (items.length < 2 && hideElements.length === 0)) {
      const heuristicHeaders = findHeuristicHeaders();
      if (heuristicHeaders.length > 0) {
        hideElements = heuristicHeaders;
        const linkEls = [];
        for (const h of heuristicHeaders) {
          h.querySelectorAll('nav a[href], a[href], button[aria-haspopup]').forEach((el) => linkEls.push(el));
        }
        const extracted = extractLinksFromElements(linkEls, 20);
        if (extracted.length >= 2) {
          items = extracted;
        }
      }
    }

    const searchInput = findSearchInput(adapter, hideElements);

    return {
      adapter,
      siteName: getSiteTitle(adapter),
      favicon: getFaviconUrl(),
      accent: (adapter && adapter.accent) || '#38bdf8',
      items,
      hideElements,
      hideSelectors,
      extraCSS,
      searchInput,
      searchSubmitUrl: adapter && adapter.searchSubmitUrl ? adapter.searchSubmitUrl : null
    };
  };
})();
