(() => {
  'use strict';

  /**
   * Crowser Site Adapters (AdBlock-style curated recipes for popular websites).
   * Each adapter defines:
   * - match(hostname): boolean
   * - name: clean display name
   * - accent: subtle highlight color for the unified bar
   * - hideSelectors: CSS selectors of in-page headers/navbars to hide cleanly
   * - extraCSS: optional layout cleanup CSS (removes leftover padding-top / margin-top)
   * - navSelectors: ordered selectors to extract navigation links from
   * - fallbackItems: optional static items when a site lazy-renders its drawer (e.g. YouTube)
   * - searchSelector: selector for the site's native search input
   * - searchSubmitUrl(query): optional clean fallback search URL if input submission is JS-gated
   */
  window.CROWSER_ADAPTERS = [
    {
      id: 'donanimhaber',
      name: 'DonanımHaber',
      accent: '#f97316',
      match: (h) => /(^|\.)donanimhaber\.com$/i.test(h),
      hideSelectors: [
        'header.site-header',
        'header',
        '#header',
        '.dh-header'
      ],
      extraCSS: `
        body { padding-top: 0 !important; }
      `,
      navSelectors: [
        'header.site-header nav:not(.gundem) a[href]:first-of-type',
        '#NavMenuIcerik3 a[href]',
        'header.site-header nav.gundem a[href]',
        'header nav a[href]'
      ],
      searchSelector: 'header input[type="search"], header input[type="text"], input[placeholder*="Ara"], input[placeholder*="ara"]',
      searchSubmitUrl: (q) => `https://www.donanimhaber.com/arama?q=${encodeURIComponent(q)}`
    },
    {
      id: 'steam',
      name: 'Steam',
      accent: '#38bdf8',
      match: (h) => /(^|\.)(steampowered|steamcommunity)\.com$/i.test(h),
      hideSelectors: [
        '#global_header',
        '#store_nav_area',
        '.store_nav_bg',
        '.responsive_header',
        '.responsive_page_template_content div:has(> div > div[role="navigation"])',
        '.responsive_page_template_content div[role="navigation"]'
      ],
      extraCSS: `
        .responsive_page_content { padding-top: 0 !important; }
        body.v6 .home_page_body_ctn { margin-top: 0 !important; }
      `,
      navSelectors: [
        '#global_header .supernav_container a.menuitem',
        '.responsive_page_template_content [role="navigation"] button',
        '.responsive_page_template_content [role="navigation"] a[href]',
        '#store_nav_area .tab > span > a.pulldown_desktop',
        '#store_nav_area a.tab'
      ],
      searchSelector: '#store_nav_search_term, .responsive_page_template_content [role="navigation"] input, input[placeholder*="ara" i], input[placeholder*="search" i]',
      searchSubmitUrl: (q) => `https://store.steampowered.com/search/?term=${encodeURIComponent(q)}`
    },
    {
      id: 'youtube',
      name: 'YouTube',
      accent: '#ff3b30',
      match: (h) => /(^|\.)youtube\.com$/i.test(h),
      hideSelectors: [
        '#masthead-container',
        'ytd-masthead'
      ],
      extraCSS: `
        ytd-app {
          --ytd-masthead-height: 0px !important;
          --ytd-toolbar-height: 0px !important;
        }
        #page-manager.ytd-app {
          margin-top: 0px !important;
        }
        ytd-mini-guide-renderer,
        #guide-spacer {
          top: 42px !important;
        }
      `,
      navSelectors: [
        'ytd-mini-guide-entry-renderer a#endpoint',
        'ytd-guide-entry-renderer a#endpoint'
      ],
      fallbackItems: [
        { label: 'Ana Sayfa', href: 'https://www.youtube.com/' },
        { label: 'Shorts', href: 'https://www.youtube.com/shorts' },
        { label: 'Abonelikler', href: 'https://www.youtube.com/feed/subscriptions' },
        { label: 'Geçmiş', href: 'https://www.youtube.com/feed/history' },
        { label: 'Oynatma Listeleri', href: 'https://www.youtube.com/feed/playlists' },
        { label: 'Trendler', href: 'https://www.youtube.com/feed/trending' }
      ],
      searchSelector: 'input#search, input[name="search_query"]',
      searchSubmitUrl: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`
    },
    {
      id: 'github',
      name: 'GitHub',
      accent: '#a855f7',
      match: (h) => /(^|\.)github\.com$/i.test(h),
      hideSelectors: [
        'header.AppHeader',
        '.AppHeader',
        'header.Header',
        'header.Header-old',
        'header.Header-logged-out'
      ],
      extraCSS: ``,
      navSelectors: [
        '.AppHeader-localBar nav a[href]',
        'nav.UnderlineNav a[href]',
        'header.AppHeader nav a[href]',
        'header nav a[href]',
        '.HeaderMenu a[href]'
      ],
      fallbackItems: [
        { label: 'Dashboard', href: 'https://github.com/' },
        { label: 'Pull Requests', href: 'https://github.com/pulls' },
        { label: 'Issues', href: 'https://github.com/issues' },
        { label: 'Explore', href: 'https://github.com/explore' },
        { label: 'Marketplace', href: 'https://github.com/marketplace' }
      ],
      searchSelector: 'input[name="q"], input#query-builder-test',
      searchSubmitUrl: (q) => `https://github.com/search?q=${encodeURIComponent(q)}`
    },
    {
      id: 'wikipedia',
      name: 'Wikipedia',
      accent: '#94a3b8',
      match: (h) => /(^|\.)wikipedia\.org$/i.test(h),
      hideSelectors: [
        '.vector-header-container',
        '.mw-header',
        '#mw-head'
      ],
      extraCSS: `
        .vector-sticky-header { display: none !important; }
      `,
      navSelectors: [
        '#p-associated-pages a[href]',
        '#p-namespaces a[href]',
        '#p-views a[href]',
        '#p-navigation a[href]'
      ],
      searchSelector: 'input[name="search"], #searchInput',
      searchSubmitUrl: (q) => `${window.location.origin}/w/index.php?search=${encodeURIComponent(q)}`
    },
    {
      id: 'amazon',
      name: 'Amazon',
      accent: '#f59e0b',
      match: (h) => /(^|\.)amazon\.(com|com\.tr|de|co\.uk|fr|es|it|co\.jp)$/i.test(h),
      hideSelectors: [
        '#navbar-main',
        '#navbar'
      ],
      extraCSS: ``,
      navSelectors: [
        '#nav-xshop a.nav-a[href]',
        '#nav-main a.nav-a[href]'
      ],
      searchSelector: '#twotabsearchtextbox',
      searchSubmitUrl: (q) => `${window.location.origin}/s?k=${encodeURIComponent(q)}`
    },
    {
      id: 'reddit',
      name: 'Reddit',
      accent: '#ff4500',
      match: (h) => /(^|\.)reddit\.com$/i.test(h),
      hideSelectors: [
        'reddit-header-large',
        'shreddit-app > header',
        'header.v2'
      ],
      extraCSS: `
        shreddit-app { --shreddit-header-height: 0px !important; }
      `,
      navSelectors: [
        'reddit-header-large a[href]',
        'nav a[href]'
      ],
      fallbackItems: [
        { label: 'Home', href: 'https://www.reddit.com/' },
        { label: 'Popular', href: 'https://www.reddit.com/r/popular/' },
        { label: 'Explore', href: 'https://www.reddit.com/explore/' },
        { label: 'All', href: 'https://www.reddit.com/r/all/' }
      ],
      searchSelector: 'input[name="q"], faceplate-search-input input',
      searchSubmitUrl: (q) => `https://www.reddit.com/search/?q=${encodeURIComponent(q)}`
    }
  ];
})();
