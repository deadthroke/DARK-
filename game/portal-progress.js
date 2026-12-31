/* Read-only bridge between the portal and this game's normal saves.
   Works seamlessly on the same origin (GitHub Pages subpath or local preview). */
(() => {
  const KEYS = ['nikopolSeason1b', 'darkTraceMiami1', 'darkTraceCalifornia1', 'darkTraceChicago1', 'darkTraceManchester1'];
  const PORTAL_BACK = '../';
  const pages = ['home', 'seasons', 'characters', 'archive', 'how', 'download', 'about'];

  function snapshot(storage) {
    try {
      return KEYS.map((key, i) => {
        const raw = storage.getItem(key);
        if (raw === null) return '0'.repeat(11);
        const data = JSON.parse(raw);
        const rows = i === 0 ? data : data?.cases;
        if (!Array.isArray(rows)) throw Error('unreadable save');
        return Array.from({ length: 11 }, (_, j) => rows[j]?.won === true ? '1' : '0').join('');
      }).join('.');
    } catch {
      return null;
    }
  }

  function available(bits, index) {
    return index === 0 || bits.slice(0, index).every(x => x === '11111111111');
  }

  function syncPortalCache() {
    try {
      const snap = snapshot(localStorage);
      if (snap) localStorage.setItem('dtPortalProgress1', snap);
      return snap;
    } catch {
      return null;
    }
  }

  // Keep the portal progress cache in sync on load and when saves change.
  syncPortalCache();
  window.addEventListener('beforeunload', syncPortalCache);

  const params = new URLSearchParams(location.search);
  if (params.get('portal') !== '1' || params.has('preview')) return;

  const back = document.createElement('a');
  back.href = PORTAL_BACK;
  back.id = 'official-portal-link';
  back.style.cssText = 'display:inline-block;padding:10px;margin:6px auto;color:#edc48a;font-weight:bold;text-decoration:underline;font-size:14px';

  const getLangCode = () => (['ru', 'en', 'uk'].includes(document.documentElement.lang) ? document.documentElement.lang : 'ru');
  const label = () => {
    const i = ['ru', 'en', 'uk'].indexOf(document.documentElement.lang);
    back.textContent = ['← Вернуться на сайт', '← Back to website', '← Повернутися на сайт'][Math.max(0, i)];
  };

  label();
  document.querySelector('footer')?.prepend(back, document.createElement('br'));
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  back.addEventListener('click', e => {
    e.preventDefault();
    const bits = syncPortalCache();
    const lang = getLangCode();
    const page = pages.includes(params.get('page')) ? params.get('page') : 'home';
    location.href = PORTAL_BACK + '#dt=' + encodeURIComponent(bits ?? 'unavailable') + '&page=' + page + '&lang=' + lang;
  });

  const lang = params.get('lang');
  if (['ru', 'en', 'uk'].includes(lang) && typeof switchLang === 'function') {
    switchLang(['ru', 'en', 'uk'].indexOf(lang));
  }

  const n = Number(params.get('season') || 0);
  const c = Number(params.get('case') || 0);
  const snap = syncPortalCache();
  const bits = snap?.split('.') ?? [];

  if (n >= 1 && n <= 5 && Number.isInteger(n) && bits.length === 5 && available(bits, n - 1)) {
    const actions = [M.original, M.miami, M.california, M.chicago, M.manchester];
    actions[n - 1]();
    if (c >= 1 && c <= 11 && Number.isInteger(c) && bits[n - 1].slice(0, c - 1).split('').every(x => x === '1')) {
      if (n === 1 && typeof enter === 'function') enter(c - 1);
      else if (n > 1) M.open(c - 1);
    }
  }
})();
