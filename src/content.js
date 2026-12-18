(() => {
  'use strict';

  // Only run in top-level browsing context on http(s)
  if (window.self !== window.top) return;
  if (!/^https?:$/i.test(window.location.protocol)) return;

  const HOST_ID = 'crowser-unified-host';
  const STYLE_ID = 'crowser-page-style';
  const BAR_HEIGHT = 42;
  const DOMAIN = window.location.hostname.replace(/^www\./i, '');

  const state = {
    globalEnabled: true,
    disabledDomains: [],
    hideOriginalHeaders: true,
    theme: 'dark', // 'dark' | 'light'
    language: 'auto', // 'auto' or any of the 13 codes in CROWSER_I18N
    peeking: false,
    extracted: null,
    mounted: false,
    lastUrl: window.location.href
  };

  function tr(key, vars) {
    return window.CROWSER_I18N ? window.CROWSER_I18N.t(state.language, key, vars) : key;
  }

  function isRtlActive() {
    if (!window.CROWSER_I18N) return false;
    return window.CROWSER_I18N.isRtl(window.CROWSER_I18N.resolveLang(state.language));
  }

  let hostEl = null;
  let shadowRoot = null;
  let resizeObserver = null;
  let openDropdown = null;

  function isEnabledHere() {
    return state.globalEnabled && !state.disabledDomains.includes(DOMAIN);
  }

  function loadSettings() {
    return new Promise((resolve) => {
      if (!chrome?.storage?.local) {
        resolve();
        return;
      }
      chrome.storage.local.get(
        ['globalEnabled', 'disabledDomains', 'hideOriginalHeaders', 'theme', 'language'],
        (res) => {
          if (typeof res.globalEnabled === 'boolean') state.globalEnabled = res.globalEnabled;
          if (Array.isArray(res.disabledDomains)) state.disabledDomains = res.disabledDomains;
          if (typeof res.hideOriginalHeaders === 'boolean') state.hideOriginalHeaders = res.hideOriginalHeaders;
          if (res.theme === 'light' || res.theme === 'dark') state.theme = res.theme;
          if (typeof res.language === 'string') state.language = res.language;
          resolve();
        }
      );
    });
  }

  function saveSettings(patch) {
    Object.assign(state, patch);
    if (chrome?.storage?.local) {
      chrome.storage.local.set(patch);
    }
  }

  function clearPageModifications() {
    document.documentElement.classList.remove('crowser-active', 'crowser-hide-headers');
    const st = document.getElementById(STYLE_ID);
    if (st) st.remove();
    document.querySelectorAll('[data-crowser-hidden="1"]').forEach((el) => {
      el.removeAttribute('data-crowser-hidden');
    });
  }

  function unmountBar() {
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    if (hostEl) {
      hostEl.remove();
      hostEl = null;
      shadowRoot = null;
    }
    state.mounted = false;
    clearPageModifications();
  }

  function applyPageCSS(extracted) {
    clearPageModifications();

    // Stamp heuristically detected header nodes
    (extracted.hideElements || []).forEach((el) => {
      if (el && !el.closest(`#${HOST_ID}`)) {
        el.setAttribute('data-crowser-hidden', '1');
      }
    });

    const hideTargets = ['[data-crowser-hidden="1"]'];
    (extracted.hideSelectors || []).forEach((sel) => {
      if (sel && typeof sel === 'string') {
        hideTargets.push(sel);
      }
    });

    const prefixedTargets = hideTargets
      .map((s) => `html.crowser-active.crowser-hide-headers ${s}`)
      .join(',\n');

    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
      html.crowser-active {
        margin-top: ${BAR_HEIGHT}px !important;
        scroll-padding-top: ${BAR_HEIGHT + 8}px !important;
      }
      ${prefixedTargets} {
        visibility: hidden !important;
        opacity: 0 !important;
        height: 0 !important;
        min-height: 0 !important;
        max-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        border: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
        position: fixed !important;
        top: -9999px !important;
        left: -9999px !important;
      }
      html.crowser-active.crowser-hide-headers {
        ${extracted.extraCSS ? '' : ''}
      }
      ${extracted.extraCSS || ''}
    `;

    (document.head || document.documentElement).appendChild(styleEl);
    document.documentElement.classList.add('crowser-active');
    if (state.hideOriginalHeaders && !state.peeking) {
      document.documentElement.classList.add('crowser-hide-headers');
    }
  }

  function triggerNativeSearch(query, extracted) {
    const q = (query || '').trim();
    if (!q) return;

    const inp = extracted.searchInput;
    if (inp && document.contains(inp)) {
      try {
        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        if (nativeSetter) {
          nativeSetter.call(inp, q);
        } else {
          inp.value = q;
        }
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));

        const form = inp.closest('form');
        if (form) {
          if (typeof form.requestSubmit === 'function') {
            form.requestSubmit();
          } else {
            form.submit();
          }
          return;
        }
        inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
        inp.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
        if (!extracted.searchSubmitUrl) return;
      } catch (_) {}
    }

    if (typeof extracted.searchSubmitUrl === 'function') {
      window.location.href = extracted.searchSubmitUrl(q);
    }
  }

  function getShadowStyles(accent, theme) {
    const isLight = theme === 'light';
    const bg = isLight ? 'rgba(248, 250, 252, 0.96)' : 'rgba(17, 21, 32, 0.96)';
    const border = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.11)';
    const fg = isLight ? '#0f172a' : '#e2e8f0';
    const muted = isLight ? '#475569' : '#94a3b8';
    const hoverBg = isLight ? 'rgba(15, 23, 42, 0.07)' : 'rgba(255, 255, 255, 0.09)';
    const pillBg = isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.08)';
    const dropBg = isLight ? '#ffffff' : '#141927';
    const inputBg = isLight ? 'rgba(15, 23, 42, 0.05)' : 'rgba(0, 0, 0, 0.34)';

    return `
      :host {
        all: initial;
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        height: ${BAR_HEIGHT}px !important;
        z-index: 2147483646 !important;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif !important;
      }
      * { box-sizing: border-box; }
      .bar {
        position: relative;
        width: 100%;
        height: ${BAR_HEIGHT}px;
        background: ${bg};
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border-bottom: 1px solid ${border};
        box-shadow: 0 4px 20px rgba(0, 0, 0, ${isLight ? '0.08' : '0.35'});
        display: flex;
        align-items: center;
        padding: 0 12px;
        gap: 10px;
        color: ${fg};
        user-select: none;
      }
      .accent-glow {
        position: absolute;
        left: 0; top: 0; bottom: 0;
        width: 340px;
        background: linear-gradient(90deg, ${accent}33 0%, transparent 100%);
        pointer-events: none;
      }
      .fav-pill {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 28px;
        padding: 0 11px 0 7px;
        border-radius: 8px;
        background: ${pillBg};
        border: 1px solid ${accent}55;
        color: ${fg};
        text-decoration: none;
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: 0.01em;
        flex-shrink: 0;
        transition: background 0.15s, border-color 0.15s;
      }
      .fav-pill:hover {
        background: ${hoverBg};
        border-color: ${accent};
      }
      .fav-img {
        width: 16px;
        height: 16px;
        border-radius: 4px;
        object-fit: contain;
        flex-shrink: 0;
      }
      .fav-fallback {
        width: 16px;
        height: 16px;
        border-radius: 4px;
        background: ${accent};
        color: #fff;
        font-size: 10px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .divider {
        width: 1px;
        height: 18px;
        background: ${border};
        flex-shrink: 0;
      }
      .nav-container {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 3px;
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }
      .nav-item-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
      }
      .nav-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 28px;
        padding: 0 10px;
        border-radius: 7px;
        font-size: 12.5px;
        font-weight: 500;
        color: ${fg};
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        border: none;
        background: transparent;
        font-family: inherit;
        transition: background 0.12s, color 0.12s;
      }
      .nav-link:hover {
        background: ${hoverBg};
      }
      .nav-link.active {
        background: ${accent}24;
        color: ${isLight ? '#0f172a' : '#ffffff'};
        font-weight: 600;
        box-shadow: inset 0 0 0 1px ${accent}55;
      }
      .caret-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 28px;
        margin-left: -4px;
        border: none;
        background: transparent;
        color: ${muted};
        cursor: pointer;
        border-radius: 6px;
        font-size: 10px;
      }
      .caret-btn:hover {
        background: ${hoverBg};
        color: ${fg};
      }
      .more-btn {
        display: none;
        align-items: center;
        gap: 4px;
        height: 28px;
        padding: 0 10px;
        border-radius: 7px;
        font-size: 12px;
        font-weight: 600;
        color: ${muted};
        background: ${pillBg};
        border: 1px solid ${border};
        cursor: pointer;
        flex-shrink: 0;
        font-family: inherit;
      }
      .more-btn.visible { display: inline-flex; }
      .more-btn:hover { color: ${fg}; background: ${hoverBg}; }

      .right-zone {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 7px;
        flex-shrink: 0;
      }
      .search-box {
        display: flex;
        align-items: center;
        height: 28px;
        width: 190px;
        border-radius: 7px;
        background: ${inputBg};
        border: 1px solid ${border};
        padding: 0 9px;
        gap: 6px;
        transition: border-color 0.15s, width 0.18s;
      }
      .search-box:focus-within {
        border-color: ${accent};
        width: 240px;
      }
      .search-icon {
        font-size: 12px;
        color: ${muted};
        flex-shrink: 0;
      }
      .search-input {
        width: 100%;
        border: none;
        outline: none;
        background: transparent;
        color: ${fg};
        font-size: 12px;
        font-family: inherit;
      }
      .search-input::placeholder { color: ${muted}; }

      .icon-btn {
        height: 28px;
        min-width: 28px;
        padding: 0 7px;
        border-radius: 7px;
        border: 1px solid ${border};
        background: ${pillBg};
        color: ${muted};
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 600;
        font-family: inherit;
        transition: background 0.14s, color 0.14s, border-color 0.14s;
      }
      .icon-btn:hover { background: ${hoverBg}; color: ${fg}; }
      .icon-btn.peeking {
        border-color: #f59e0b;
        color: #fbbf24;
        background: rgba(245, 158, 11, 0.14);
      }
      .crow-btn {
        padding: 0 8px 0 5px;
        border-color: rgba(56, 189, 248, 0.35);
      }
      .crow-btn img {
        width: 18px;
        height: 18px;
        border-radius: 4px;
        object-fit: cover;
      }

      /* Floating dropdown panel inside Shadow DOM */
      .dropdown {
        position: fixed;
        top: ${BAR_HEIGHT + 4}px;
        min-width: 205px;
        max-width: 300px;
        max-height: 70vh;
        overflow-y: auto;
        background: ${dropBg};
        border: 1px solid ${border};
        border-radius: 10px;
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.45);
        padding: 6px;
        display: none;
        flex-direction: column;
        gap: 2px;
        z-index: 2147483647;
      }
      .dropdown.open { display: flex; }
      .drop-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 10px;
        border-radius: 7px;
        font-size: 12.5px;
        font-weight: 500;
        color: ${fg};
        text-decoration: none;
        background: transparent;
        border: none;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
        width: 100%;
      }
      .drop-item:hover { background: ${hoverBg}; }
      .drop-sep { height: 1px; background: ${border}; margin: 4px 2px; }
      .drop-meta {
        padding: 5px 10px;
        font-size: 11px;
        color: ${muted};
      }
      .drop-danger { color: #fb7185; }
    `;
  }

  function closeDropdowns() {
    if (openDropdown) {
      openDropdown.classList.remove('open');
      openDropdown = null;
    }
  }

  function positionDropdown(dropEl, anchorEl, alignRight = false) {
    const rect = anchorEl.getBoundingClientRect();
    dropEl.style.left = '';
    dropEl.style.right = '';
    if (alignRight) {
      const rightOffset = Math.max(8, window.innerWidth - rect.right);
      dropEl.style.right = `${rightOffset}px`;
    } else {
      const leftOffset = Math.min(rect.left, window.innerWidth - 230);
      dropEl.style.left = `${Math.max(8, leftOffset)}px`;
    }
  }

  function createMenuNode(item) {
    if (item.href) {
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      return a;
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = item.label;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (item.sourceEl && typeof item.sourceEl.click === 'function') {
        item.sourceEl.click();
      }
    });
    return btn;
  }

  function mountBar(extracted) {
    unmountBar();
    state.extracted = extracted;

    applyPageCSS(extracted);

    hostEl = document.createElement('div');
    hostEl.id = HOST_ID;
    shadowRoot = hostEl.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = getShadowStyles(extracted.accent, state.theme);
    shadowRoot.appendChild(style);

    const rtl = isRtlActive();
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.dir = rtl ? 'rtl' : 'ltr';

    const glow = document.createElement('div');
    glow.className = 'accent-glow';
    if (rtl) {
      glow.style.left = 'auto';
      glow.style.right = '0';
      glow.style.background = `linear-gradient(270deg, ${extracted.accent}33 0%, transparent 100%)`;
    }
    bar.appendChild(glow);

    // 1. FAR LEFT (or FAR RIGHT in RTL): Site Favicon + Site Name Pill
    const favPill = document.createElement('a');
    favPill.className = 'fav-pill';
    favPill.href = window.location.origin + '/';
    favPill.title = tr('homepage', { site: extracted.siteName });

    const favImg = document.createElement('img');
    favImg.className = 'fav-img';
    favImg.src = extracted.favicon;
    favImg.alt = extracted.siteName;
    favImg.onerror = () => {
      const fb = document.createElement('span');
      fb.className = 'fav-fallback';
      fb.textContent = (extracted.siteName || 'W').charAt(0).toUpperCase();
      favImg.replaceWith(fb);
    };
    favPill.appendChild(favImg);

    const siteSpan = document.createElement('span');
    siteSpan.textContent = extracted.siteName;
    favPill.appendChild(siteSpan);
    bar.appendChild(favPill);

    const divider = document.createElement('div');
    divider.className = 'divider';
    bar.appendChild(divider);

    // 2. CENTER: Site Navigation Items + Overflow "Daha fazla"
    const navContainer = document.createElement('div');
    navContainer.className = 'nav-container';
    bar.appendChild(navContainer);

    const subDropdown = document.createElement('div');
    subDropdown.className = 'dropdown';
    subDropdown.dir = rtl ? 'rtl' : 'ltr';
    shadowRoot.appendChild(subDropdown);

    const itemNodes = extracted.items.map((item) => {
      const wrap = document.createElement('div');
      wrap.className = 'nav-item-wrap';

      const node = createMenuNode(item);
      node.className = `nav-link${item.active ? ' active' : ''}`;
      wrap.appendChild(node);

      if (item.children && item.children.length > 0) {
        const caret = document.createElement('button');
        caret.type = 'button';
        caret.className = 'caret-btn';
        caret.textContent = '▾';
        caret.title = tr('submenu', { item: item.label });
        caret.addEventListener('click', (e) => {
          e.stopPropagation();
          const wasOpen = openDropdown === subDropdown && subDropdown.dataset.owner === item.label;
          closeDropdowns();
          if (wasOpen) return;

          subDropdown.innerHTML = '';
          subDropdown.dataset.owner = item.label;
          item.children.forEach((child) => {
            const cNode = createMenuNode(child);
            cNode.className = 'drop-item';
            subDropdown.appendChild(cNode);
          });
          positionDropdown(subDropdown, wrap, false);
          subDropdown.classList.add('open');
          openDropdown = subDropdown;
        });
        wrap.appendChild(caret);
      }

      navContainer.appendChild(wrap);
      return { item, wrap };
    });

    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'more-btn';
    moreBtn.textContent = tr('more', { n: 0 });
    bar.appendChild(moreBtn);

    const moreDropdown = document.createElement('div');
    moreDropdown.className = 'dropdown';
    moreDropdown.dir = rtl ? 'rtl' : 'ltr';
    shadowRoot.appendChild(moreDropdown);

    let overflowItems = [];
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = openDropdown === moreDropdown;
      closeDropdowns();
      if (wasOpen) return;

      moreDropdown.innerHTML = '';
      overflowItems.forEach((item) => {
        const node = createMenuNode(item);
        node.className = 'drop-item';
        moreDropdown.appendChild(node);
      });
      positionDropdown(moreDropdown, moreBtn, !rtl);
      moreDropdown.classList.add('open');
      openDropdown = moreDropdown;
    });

    // 3. RIGHT ZONE: Site Search + Peek Original Header + Crowser Crow Menu
    const rightZone = document.createElement('div');
    rightZone.className = 'right-zone';

    if (extracted.searchInput || extracted.searchSubmitUrl) {
      const searchBox = document.createElement('form');
      searchBox.className = 'search-box';
      searchBox.innerHTML = `<span class="search-icon">🔍</span>`;
      const sInput = document.createElement('input');
      sInput.type = 'text';
      sInput.className = 'search-input';
      sInput.placeholder = tr('searchPlaceholder', { site: extracted.siteName });
      searchBox.appendChild(sInput);
      searchBox.addEventListener('submit', (e) => {
        e.preventDefault();
        triggerNativeSearch(sInput.value, extracted);
      });
      rightZone.appendChild(searchBox);
    }

    // Peek button (toggle original site header visibility without removing Crowser bar)
    const peekBtn = document.createElement('button');
    peekBtn.type = 'button';
    peekBtn.className = `icon-btn${state.peeking ? ' peeking' : ''}`;
    peekBtn.title = tr('peekTitle');
    peekBtn.textContent = state.peeking ? tr('peekOn') : '👁';
    peekBtn.addEventListener('click', () => {
      state.peeking = !state.peeking;
      document.documentElement.classList.toggle('crowser-hide-headers', state.hideOriginalHeaders && !state.peeking);
      peekBtn.classList.toggle('peeking', state.peeking);
      peekBtn.textContent = state.peeking ? tr('peekOn') : '👁';
    });
    rightZone.appendChild(peekBtn);

    // Crow settings menu button
    const crowBtn = document.createElement('button');
    crowBtn.type = 'button';
    crowBtn.className = 'icon-btn crow-btn';
    crowBtn.title = tr('crowMenuTitle');
    const crowImg = document.createElement('img');
    crowImg.src = chrome?.runtime?.getURL ? chrome.runtime.getURL('icons/icon32.png') : '';
    crowImg.alt = 'Crowser';
    crowBtn.appendChild(crowImg);
    const crowCaret = document.createElement('span');
    crowCaret.textContent = '▾';
    crowBtn.appendChild(crowCaret);
    rightZone.appendChild(crowBtn);

    const crowDropdown = document.createElement('div');
    crowDropdown.className = 'dropdown';
    crowDropdown.dir = rtl ? 'rtl' : 'ltr';
    shadowRoot.appendChild(crowDropdown);

    crowBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = openDropdown === crowDropdown;
      closeDropdowns();
      if (wasOpen) return;

      const modeLabel = extracted.adapter
        ? tr('adapterMode', { name: extracted.adapter.name })
        : tr('autoMode');
      crowDropdown.innerHTML = `
        <div class="drop-meta"><strong>Crowser</strong> · ${modeLabel} (${tr('itemCount', { n: extracted.items.length })})</div>
        <div class="drop-sep"></div>
      `;

      const rescanBtn = document.createElement('button');
      rescanBtn.className = 'drop-item';
      rescanBtn.textContent = tr('rescan');
      rescanBtn.onclick = () => { closeDropdowns(); runExtraction(true); };
      crowDropdown.appendChild(rescanBtn);

      const themeBtn = document.createElement('button');
      themeBtn.className = 'drop-item';
      themeBtn.textContent = state.theme === 'dark' ? tr('switchLight') : tr('switchDark');
      themeBtn.onclick = () => {
        closeDropdowns();
        saveSettings({ theme: state.theme === 'dark' ? 'light' : 'dark' });
        mountBar(extracted);
      };
      crowDropdown.appendChild(themeBtn);

      const toggleHideBtn = document.createElement('button');
      toggleHideBtn.className = 'drop-item';
      toggleHideBtn.textContent = state.peeking ? tr('hideOriginal') : tr('showOriginal');
      toggleHideBtn.onclick = () => { closeDropdowns(); peekBtn.click(); };
      crowDropdown.appendChild(toggleHideBtn);

      const sep = document.createElement('div');
      sep.className = 'drop-sep';
      crowDropdown.appendChild(sep);

      const disableSiteBtn = document.createElement('button');
      disableSiteBtn.className = 'drop-item drop-danger';
      disableSiteBtn.textContent = tr('disableSite', { domain: DOMAIN });
      disableSiteBtn.onclick = () => {
        closeDropdowns();
        const next = Array.from(new Set([...state.disabledDomains, DOMAIN]));
        saveSettings({ disabledDomains: next });
        unmountBar();
      };
      crowDropdown.appendChild(disableSiteBtn);

      const hint = document.createElement('div');
      hint.className = 'drop-meta';
      hint.textContent = tr('shortcutHint');
      crowDropdown.appendChild(hint);

      positionDropdown(crowDropdown, crowBtn, !rtl);
      crowDropdown.classList.add('open');
      openDropdown = crowDropdown;
    });

    bar.appendChild(rightZone);
    shadowRoot.appendChild(bar);
    document.documentElement.appendChild(hostEl);
    state.mounted = true;

    // Responsive overflow calculator: keeps the bar strictly 1 crisp line (supports LTR & RTL)
    function layoutOverflow() {
      itemNodes.forEach(({ wrap }) => { wrap.style.display = 'inline-flex'; });
      moreBtn.classList.remove('visible');
      overflowItems = [];

      const navRect = navContainer.getBoundingClientRect();
      const isOverflowing = (r) => rtl ? (r.left < navRect.left + 6) : (r.right > navRect.right - 6);

      for (const { item, wrap } of itemNodes) {
        if (isOverflowing(wrap.getBoundingClientRect())) {
          wrap.style.display = 'none';
          overflowItems.push(item);
        }
      }
      if (overflowItems.length > 0) {
        moreBtn.classList.add('visible');
        moreBtn.textContent = tr('more', { n: overflowItems.length });
        const tightenedRect = navContainer.getBoundingClientRect();
        const isTightOverflow = (r) => rtl ? (r.left < tightenedRect.left + 6) : (r.right > tightenedRect.right - 6);
        for (let i = itemNodes.length - 1; i >= 0; i--) {
          const { item, wrap } = itemNodes[i];
          if (wrap.style.display !== 'none' && isTightOverflow(wrap.getBoundingClientRect())) {
            wrap.style.display = 'none';
            overflowItems.unshift(item);
          }
        }
        moreBtn.textContent = tr('more', { n: overflowItems.length });
      }
    }

    requestAnimationFrame(layoutOverflow);
    resizeObserver = new ResizeObserver(layoutOverflow);
    resizeObserver.observe(bar);
  }

  function runExtraction(force = false) {
    if (!isEnabledHere()) {
      unmountBar();
      return;
    }

    // Temporarily reveal headers when scanning so getBoundingClientRect works accurately
    const wasHidden = document.documentElement.classList.contains('crowser-hide-headers');
    if (wasHidden) document.documentElement.classList.remove('crowser-hide-headers');

    const extracted = window.CROWSER_EXTRACT ? window.CROWSER_EXTRACT() : null;

    if (wasHidden && !force) document.documentElement.classList.add('crowser-hide-headers');

    if (!extracted || extracted.items.length < 2) {
      unmountBar();
      return;
    }

    mountBar(extracted);
  }

  // Close open dropdowns when clicking anywhere outside
  document.addEventListener('click', closeDropdowns);

  // Keyboard shortcut: Alt+M toggles Crowser bar on current tab
  document.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'm' || e.key === 'M')) {
      e.preventDefault();
      if (state.mounted) {
        unmountBar();
      } else {
        // Re-enable temporarily or re-scan
        if (!isEnabledHere()) {
          saveSettings({
            globalEnabled: true,
            disabledDomains: state.disabledDomains.filter((d) => d !== DOMAIN)
          });
        }
        runExtraction(true);
      }
    }
  });

  // Listen for messages from extension toolbar popup
  if (chrome?.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg.type === 'CROWSER_GET_STATE') {
        sendResponse({
          domain: DOMAIN,
          globalEnabled: state.globalEnabled,
          siteEnabled: !state.disabledDomains.includes(DOMAIN),
          mounted: state.mounted,
          peeking: state.peeking,
          theme: state.theme,
          language: state.language,
          itemCount: state.extracted?.items?.length || 0,
          adapterName: state.extracted?.adapter?.name || null
        });
        return true;
      }

      if (msg.type === 'CROWSER_SET_LANG') {
        saveSettings({ language: msg.language || 'auto' });
        if (state.mounted && state.extracted) mountBar(state.extracted);
        sendResponse({ ok: true });
        return true;
      }

      if (msg.type === 'CROWSER_TOGGLE_GLOBAL') {
        saveSettings({ globalEnabled: Boolean(msg.enabled) });
        if (isEnabledHere()) runExtraction(true);
        else unmountBar();
        sendResponse({ ok: true });
        return true;
      }

      if (msg.type === 'CROWSER_TOGGLE_SITE') {
        const next = msg.enabled
          ? state.disabledDomains.filter((d) => d !== DOMAIN)
          : Array.from(new Set([...state.disabledDomains, DOMAIN]));
        saveSettings({ disabledDomains: next });
        if (isEnabledHere()) runExtraction(true);
        else unmountBar();
        sendResponse({ ok: true });
        return true;
      }

      if (msg.type === 'CROWSER_TOGGLE_PEEK') {
        state.peeking = !state.peeking;
        document.documentElement.classList.toggle('crowser-hide-headers', state.hideOriginalHeaders && !state.peeking);
        if (state.mounted && state.extracted) mountBar(state.extracted);
        sendResponse({ peeking: state.peeking });
        return true;
      }

      if (msg.type === 'CROWSER_SET_THEME') {
        saveSettings({ theme: msg.theme });
        if (state.mounted && state.extracted) mountBar(state.extracted);
        sendResponse({ ok: true });
        return true;
      }

      if (msg.type === 'CROWSER_RESCAN') {
        runExtraction(true);
        sendResponse({ ok: true, itemCount: state.extracted?.items?.length || 0 });
        return true;
      }
    });
  }

  // SPA navigation watcher (YouTube, GitHub, Reddit, etc.)
  setInterval(() => {
    if (window.location.href !== state.lastUrl) {
      state.lastUrl = window.location.href;
      if (isEnabledHere()) {
        setTimeout(() => runExtraction(true), 650);
      }
    }
  }, 800);

  // Boot sequence
  loadSettings().then(() => {
    if (!isEnabledHere()) return;
    runExtraction(false);
    // Secondary delayed pass for heavy client-rendered apps (React/Next/YouTube)
    setTimeout(() => {
      if (isEnabledHere() && (!state.mounted || (state.extracted && state.extracted.items.length < 3))) {
        runExtraction(true);
      }
    }, 1400);
  });
})();
