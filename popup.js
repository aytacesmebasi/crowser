(() => {
  'use strict';

  const i18n = window.CROWSER_I18N;
  const domainEl = document.getElementById('domain');
  const metaEl = document.getElementById('meta');
  const toggleGlobal = document.getElementById('toggle-global');
  const toggleSite = document.getElementById('toggle-site');
  const langSelect = document.getElementById('lang-select');
  const btnPeek = document.getElementById('btn-peek');
  const btnRescan = document.getElementById('btn-rescan');
  const btnTheme = document.getElementById('btn-theme');

  const lblSubtitle = document.getElementById('lbl-subtitle');
  const lblGlobal = document.getElementById('lbl-global');
  const lblSite = document.getElementById('lbl-site');
  const lblLang = document.getElementById('lbl-lang');
  const lblTip1 = document.getElementById('lbl-tip1');
  const lblTip2 = document.getElementById('lbl-tip2');

  let activeTabId = null;
  let currentTheme = 'dark';
  let currentLang = 'auto';
  let lastTabState = null;

  function tr(key, vars) {
    return i18n.t(currentLang, key, vars);
  }

  function populateLangOptions() {
    langSelect.innerHTML = '';
    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    autoOpt.textContent = tr('langAuto');
    langSelect.appendChild(autoOpt);

    i18n.LANGUAGES.forEach((l) => {
      const opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = l.label;
      langSelect.appendChild(opt);
    });
    langSelect.value = currentLang;
  }

  function applyLocalization() {
    const resolved = i18n.resolveLang(currentLang);
    document.documentElement.lang = resolved;
    document.documentElement.dir = i18n.isRtl(resolved) ? 'rtl' : 'ltr';

    lblSubtitle.textContent = tr('popupSubtitle');
    lblGlobal.textContent = tr('popupGlobalToggle');
    lblSite.textContent = tr('popupSiteToggle');
    lblLang.textContent = tr('popupLanguage');
    btnRescan.textContent = tr('popupRescan');
    btnTheme.textContent = currentTheme === 'dark' ? tr('switchLight') : tr('switchDark');
    lblTip1.textContent = tr('popupTip1');
    lblTip2.textContent = tr('popupTip2');

    populateLangOptions();

    if (lastTabState) {
      renderTabState(lastTabState);
    }
  }

  function renderTabState(st) {
    lastTabState = st;
    domainEl.textContent = st.domain || 'Web';
    toggleGlobal.checked = Boolean(st.globalEnabled);
    toggleSite.checked = Boolean(st.siteEnabled);
    currentTheme = st.theme || 'dark';
    btnPeek.textContent = st.peeking ? tr('popupPeekHide') : tr('popupPeekShow');
    btnTheme.textContent = currentTheme === 'dark' ? tr('switchLight') : tr('switchDark');

    if (!st.globalEnabled || !st.siteEnabled) {
      metaEl.textContent = tr('popupDisabled');
    } else if (st.mounted) {
      const mode = st.adapterName ? tr('adapterMode', { name: st.adapterName }) : tr('autoMode');
      metaEl.textContent = tr('popupActive', { mode, n: st.itemCount });
    } else {
      metaEl.textContent = tr('popupNoMenu');
    }
  }

  function sendToTab(payload, cb) {
    if (!activeTabId) return;
    chrome.tabs.sendMessage(activeTabId, payload, (res) => {
      if (chrome.runtime.lastError) {
        metaEl.textContent = tr('popupUnavailable');
        return;
      }
      if (cb) cb(res);
    });
  }

  function refreshState() {
    sendToTab({ type: 'CROWSER_GET_STATE' }, (st) => {
      if (!st) return;
      if (st.language && st.language !== currentLang) {
        currentLang = st.language;
        applyLocalization();
      }
      renderTabState(st);
    });
  }

  chrome.storage.local.get(['language', 'theme'], (res) => {
    if (typeof res.language === 'string') currentLang = res.language;
    if (res.theme === 'light' || res.theme === 'dark') currentTheme = res.theme;
    applyLocalization();

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || !tabs[0]) return;
      activeTabId = tabs[0].id;
      try {
        const u = new URL(tabs[0].url || '');
        domainEl.textContent = u.hostname.replace(/^www\./i, '') || u.protocol;
      } catch (_) {
        domainEl.textContent = 'Tab';
      }
      refreshState();
    });
  });

  toggleGlobal.addEventListener('change', () => {
    sendToTab({ type: 'CROWSER_TOGGLE_GLOBAL', enabled: toggleGlobal.checked }, () => {
      setTimeout(refreshState, 150);
    });
  });

  toggleSite.addEventListener('change', () => {
    sendToTab({ type: 'CROWSER_TOGGLE_SITE', enabled: toggleSite.checked }, () => {
      setTimeout(refreshState, 150);
    });
  });

  langSelect.addEventListener('change', () => {
    currentLang = langSelect.value;
    chrome.storage.local.set({ language: currentLang });
    applyLocalization();
    sendToTab({ type: 'CROWSER_SET_LANG', language: currentLang }, () => {
      setTimeout(refreshState, 120);
    });
  });

  btnPeek.addEventListener('click', () => {
    sendToTab({ type: 'CROWSER_TOGGLE_PEEK' }, () => refreshState());
  });

  btnRescan.addEventListener('click', () => {
    sendToTab({ type: 'CROWSER_RESCAN' }, () => setTimeout(refreshState, 150));
  });

  btnTheme.addEventListener('click', () => {
    const next = currentTheme === 'dark' ? 'light' : 'dark';
    currentTheme = next;
    chrome.storage.local.set({ theme: next });
    applyLocalization();
    sendToTab({ type: 'CROWSER_SET_THEME', theme: next }, () => refreshState());
  });
})();
