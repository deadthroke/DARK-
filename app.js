'use strict';
(() => {
  const GAME = 'game';
  const SAVE_KEYS = ['nikopolSeason1b', 'darkTraceMiami1', 'darkTraceCalifornia1', 'darkTraceChicago1', 'darkTraceManchester1'];
  const tabs = ['home', 'seasons', 'characters', 'archive', 'how', 'download', 'about', 'game'];
  const titles = [
    ['Главная', 'Home', 'Головна'],
    ['Сезоны', 'Seasons', 'Сезони'],
    ['Персонажи', 'Characters', 'Персонажі'],
    ['Архив', 'Archive', 'Архів'],
    ['Как играть', 'How to play', 'Як грати'],
    ['Скачать', 'Download', 'Завантажити'],
    ['О проекте', 'About', 'Про проєкт'],
    ['Игра', 'Game', 'Гра']
  ];

  const cities = [
    {
      city: ['Никополь', 'Nikopol', 'Нікополь'],
      title: ['Десять свидетелей', 'Ten witnesses', 'Десять свідків'],
      img: 'nikopol-cover.png',
      desc: [
        'В Никополе начинается цепочка загадочных преступлений. Изучайте улики, разговаривайте со свидетелями и ищите то, что связывает расследования.',
        'A series of mysterious crimes begins in Nikopol. Study evidence, interview witnesses and discover what connects the cases.',
        'У Нікополі починається ланцюг загадкових злочинів. Вивчайте докази, розмовляйте зі свідками та шукайте зв’язок між справами.'
      ]
    },
    {
      city: ['Майами', 'Miami', 'Маямі'],
      title: ['Возвращение в Майами', 'Return to Miami', 'Повернення до Маямі'],
      img: 'miami-banner.jpg',
      desc: [
        'Новый след ведёт к Атлантическому побережью. За неоновыми огнями скрываются чужие тайны и старые связи.',
        'A new lead takes the team to the Atlantic coast. Behind the neon lights lie secrets and old connections.',
        'Новий слід веде до Атлантичного узбережжя. За неоновими вогнями ховаються чужі таємниці й давні зв’язки.'
      ]
    },
    {
      city: ['Калифорния', 'California', 'Каліфорнія'],
      title: ['Отдых в Калифорнии', 'Vacation in California', 'Відпочинок у Каліфорнії'],
      img: 'california-banner.png',
      desc: [
        'Солнечное побережье обманчиво спокойно. Команде предстоит отличить совпадения от доказательств.',
        'The sunny coast is deceptively calm. The team must separate coincidence from evidence.',
        'Сонячне узбережжя оманливо спокійне. Команді доведеться відрізнити збіги від доказів.'
      ]
    },
    {
      city: ['Чикаго', 'Chicago', 'Чикаго'],
      title: ['Холодное дело', 'Cold case', 'Холодна справа'],
      img: 'chicago-banner.png',
      desc: [
        'Под снегом и холодом большого города скрываются старые дела и новые цифровые следы.',
        'Beneath the winter city lie old cases and new digital trails.',
        'Під снігом і холодом великого міста приховані старі справи та нові цифрові сліди.'
      ]
    },
    {
      city: ['Манчестер', 'Manchester', 'Манчестер'],
      title: ['Последняя нить', 'The final thread', 'Остання нитка'],
      img: 'man-banner.webp',
      desc: [
        'В дождливом Манчестере отдельные расследования сходятся в одну историю. Каждый сохранённый факт имеет значение.',
        'In rainy Manchester, separate investigations converge into one story. Every preserved fact matters.',
        'У дощовому Манчестері окремі розслідування сходяться в одну історію. Кожен збережений факт має значення.'
      ]
    }
  ];

  const person = [
    {
      name: ['Декстер Морган', 'Dexter Morgan', 'Декстер Морган'],
      role: ['Эксперт-криминалист', 'Forensic specialist', 'Експерт-криміналіст'],
      desc: [
        'Хладнокровно изучает вещественные доказательства, проверяет версии и обращает внимание на детали.',
        'Examines physical evidence, tests theories and pays attention to details.',
        'Холоднокровно вивчає речові докази, перевіряє версії та звертає увагу на деталі.'
      ],
      img: 'duo.jpg',
      cls: 'duo',
      position: '0% center',
      unlock: () => true
    },
    {
      name: ['Скуби-Ду', 'Scooby-Doo', 'Скубі-Ду'],
      role: ['Напарник и поиск улик', 'Partner and clue finder', 'Напарник і пошук доказів'],
      desc: [
        'Часто замечает то, что люди пропускают. Помогает исследовать места событий и находить скрытые предметы.',
        'Often notices what people miss. Helps examine locations and find hidden objects.',
        'Часто помічає те, що люди пропускають. Допомагає досліджувати локації та знаходити приховані предмети.'
      ],
      img: 'duo.jpg',
      cls: 'duo',
      position: '100% center',
      unlock: () => true
    },
    {
      name: ['Шерлок Холмс', 'Sherlock Holmes', 'Шерлок Голмс'],
      role: ['Дедукция', 'Deduction', 'Дедукція'],
      desc: [
        'Соединяет свидетельства, проверяет логические цепочки и выявляет противоречия.',
        'Connects testimony, checks lines of reasoning and identifies contradictions.',
        'Поєднує свідчення, перевіряє логічні ланцюжки та виявляє суперечності.'
      ],
      img: 'cast-portraits-v2.png',
      cls: 'cast',
      position: '0% center',
      unlock: () => openSeason(1) && done[1][1] === '1'
    },
    {
      name: ['Патрик Джейн', 'Patrick Jane', 'Патрік Джейн'],
      role: ['Наблюдение и психология', 'Observation and psychology', 'Спостереження і психологія'],
      desc: [
        'Замечает реакции собеседников и помогает различать искренние показания и неполные версии.',
        'Reads interview reactions and helps distinguish honest testimony from incomplete accounts.',
        'Помічає реакції співрозмовників і допомагає відрізняти щирі свідчення від неповних версій.'
      ],
      img: 'cast-portraits-v2.png',
      cls: 'cast',
      position: '50% center',
      unlock: () => openSeason(2)
    },
    {
      name: ['Эйден Брукс', 'Eiden Brooks', 'Ейден Брукс'],
      role: ['Цифровые расследования', 'Digital investigation', 'Цифрові розслідування'],
      desc: [
        'Сопоставляет цифровые записи и помогает проверить источники информации.',
        'Compares digital records and helps verify information sources.',
        'Зіставляє цифрові записи та допомагає перевірити джерела інформації.'
      ],
      img: 'cast-portraits-v2.png',
      cls: 'cast',
      position: '100% center',
      unlock: () => openSeason(3) && done[3].slice(0, 2) === '11'
    }
  ];

  const videoChapters = [
    [0, ['Начало дела', 'Open a case', 'Початок справи']],
    [5, ['Карта и улики', 'Map and clues', 'Карта й докази']],
    [22, ['Досье', 'Dossier', 'Досьє']],
    [33, ['Доска улик', 'Evidence board', 'Дошка доказів']],
    [49, ['Блокнот', 'Notebook', 'Блокнот']],
    [55, ['Протокол', 'Final report', 'Протокол']]
  ];

  const icons = {
    lock: '<svg class="lock-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    search: '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.2v13.6a1 1 0 0 0 1.52.85l10.8-6.8a1 1 0 0 0 0-1.7L8.52 4.35A1 1 0 0 0 7 5.2z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    desktop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    silhouette: '<svg class="person-shape" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M60 12c11 0 19 8.8 19 20.5 0 9.4-5.2 17.5-12.6 20.2v5.8c14.6 3.5 29.6 13.6 37.2 31.8 1.5 3.6 2.8 8.3 3.4 13.7H13c.6-5.4 1.9-10.1 3.4-13.7 7.6-18.2 22.6-28.3 37.2-31.8v-5.8C46.2 50 41 41.9 41 32.5 41 20.8 49 12 60 12z"/></svg>',
    magnifier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="13.5" cy="10.5" r="6"/><path d="M9.2 14.8L4.5 19.5"/></svg>'
  };

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const storage = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const EMPTY = Array(5).fill('00000000000');
  const raw = storage.get('dtPortalProgress1');
  const valid = s => typeof s === 'string' && /^[01]{11}(\.[01]{11}){4}$/.test(s);
  let done = valid(raw) ? raw.split('.') : EMPTY.slice();
  let syncStatus = valid(raw) ? 'cached' : 'new';
  let lang = Number(storage.get('dtPortalLang') || 0);
  if (![0, 1, 2].includes(lang)) lang = 0;

  const L = a => a[lang] ?? a[0];
  const T = (...a) => L(a);
  const tr = s => esc(L(s));

  let currentPage = 'home';
  let seasonDetail = -1;
  let filter = -1;
  let query = '';
  let rainStop = null;
  let toastTimer = null;
  let gameFrame = null;
  let gameLaunchKey = null;

  const count = i => done[i].split('').filter(x => x === '1').length;
  const openSeason = i => i === 0 || done.slice(0, i).every(x => x === '11111111111');
  const openCase = (i, j) => openSeason(i) && done[i].substring(0, j).split('').every(x => x === '1');
  const firstSeason = () => {
    let i = 0;
    while (i < 4 && openSeason(i + 1)) i++;
    return i;
  };

  function consumeHash() {
    const h = location.hash.substring(1);
    const params = new URLSearchParams(h);
    if (params.has('dt')) {
      const bits = params.get('dt');
      if (valid(bits)) {
        done = bits.split('.');
        storage.set('dtPortalProgress1', bits);
        syncStatus = 'synced';
      } else {
        syncStatus = 'unavailable';
      }
      let next = params.get('page');
      if (!tabs.includes(next)) next = 'home';
      const a = ['ru', 'en', 'uk'].indexOf(params.get('lang'));
      if (a !== -1) {
        lang = a;
        storage.set('dtPortalLang', String(lang));
      }
      history.replaceState(null, '', '#' + next);
      currentPage = next;
      return true;
    }
    const route = h.split('?')[0];
    currentPage = tabs.includes(route) ? route : 'home';
    return false;
  }

  const returned = consumeHash();

  function showToast(html, duration = 5200) {
    const el = $('#toast');
    if (!el) return;
    clearTimeout(toastTimer);
    el.innerHTML = html;
    el.hidden = false;
    toastTimer = setTimeout(() => { el.hidden = true; }, duration);
  }

  function readGameSnapshot() {
    try {
      return SAVE_KEYS.map((key, i) => {
        const s = storage.get(key);
        if (s === null) return '0'.repeat(11);
        const data = JSON.parse(s);
        const rows = i === 0 ? data : data?.cases;
        if (!Array.isArray(rows)) throw Error('unreadable save');
        return Array.from({ length: 11 }, (_, j) => rows[j]?.won === true ? '1' : '0').join('');
      }).join('.');
    } catch {
      return null;
    }
  }

  function applySnapshot(showFeedback = false) {
    const bits = readGameSnapshot();
    if (bits && valid(bits)) {
      done = bits.split('.');
      storage.set('dtPortalProgress1', bits);
      syncStatus = 'synced';
      if (showFeedback) {
        const total = done.reduce((acc, s) => acc + s.split('').filter(x => x === '1').length, 0);
        showToast(esc(T(
          'Прогресс синхронизирован: раскрыто дел — ' + total + ' из 55.',
          'Progress synced: ' + total + ' of 55 cases solved.',
          'Прогрес синхронізовано: розкрито справ — ' + total + ' з 55.'
        )), 3600);
      }
      return true;
    }
    syncStatus = 'unavailable';
    if (showFeedback) {
      showToast(esc(T(
        'Сохранения игры пока недоступны или повреждены.',
        'Game saves are not available yet.',
        'Збереження гри поки недоступні або пошкоджені.'
      )), 3600);
    }
    return false;
  }

  function syncProgress() {
    applySnapshot(true);
    render(false);
  }

  // Game is a route of the portal, not a separate top-level page.
  function gameURL(season = 0, cas = 0) {
    const p = new URLSearchParams();
    if (season) p.set('season', String(season));
    if (cas) p.set('case', String(cas));
    const query = p.toString();
    return '#game' + (query ? '?' + query : '');
  }

  function gameRequest() {
    const raw = location.hash.slice(1);
    const query = raw.includes('?') ? new URLSearchParams(raw.slice(raw.indexOf('?') + 1)) : new URLSearchParams();
    const requestedSeason = Number(query.get('season'));
    const requestedCase = Number(query.get('case'));
    const season = Number.isInteger(requestedSeason) && requestedSeason >= 1 && requestedSeason <= 5 && openSeason(requestedSeason - 1)
      ? requestedSeason : firstSeason() + 1;
    const cas = Number.isInteger(requestedCase) && requestedCase >= 1 && requestedCase <= 11 && openCase(season - 1, requestedCase - 1)
      ? requestedCase : 0;
    return { explicit: query.has('season') || query.has('case'), season, cas };
  }

  function syncEmbeddedLanguage() {
    if (!gameFrame) return;
    gameFrame.title = T('Тёмный след — игра', 'Dark Trace — game', 'Темний слід — гра');
    const loadingText = $('#game-screen .game-loading span:last-child');
    if (loadingText) loadingText.textContent = T('Загрузка игры…', 'Loading game…', 'Завантаження гри…');
    try {
      const doc = gameFrame.contentDocument;
      const code = ['ru', 'en', 'uk'][lang];
      if (doc && doc.documentElement.lang !== code && typeof gameFrame.contentWindow.switchLang === 'function') {
        gameFrame.contentWindow.switchLang(lang);
      }
    } catch {}
  }

  function prepareEmbeddedGame(frame) {
    if (frame !== gameFrame) return;
    try {
      const doc = frame.contentDocument;
      // The portal and game are same-origin. Hide only the duplicated
      // game branding/language selectors; keep its navigation and game logic.
      if (doc && doc.head && !doc.getElementById('dt-embedded-style')) {
        const style = doc.createElement('style');
        style.id = 'dt-embedded-style';
        // Share the portal's rainy city backdrop, without affecting the game UI.
        style.textContent = `
          html {
            min-height: 100%;
            color-scheme: dark;
            scrollbar-color: #526064 #091216;
            background-color: #091216;
          }
          html::before {
            content: "";
            position: fixed;
            inset: 0;
            z-index: -1;
            pointer-events: none;
            background: linear-gradient(180deg, rgba(5,14,18,.30), rgba(5,14,18,.68)),
              url("../assets/man-banner.webp") center center / cover no-repeat;
          }
          html body {
            min-height: 100vh;
            min-height: 100dvh;
            background: transparent !important;
          }
          main > nav, #seriesRoot .series-nav {
            background: #0a151a;
          }
          main > header { display: none !important; }
          #official-portal-link, #official-portal-link + br { display: none !important; }
          @media (max-width: 560px) {
            html::before { background-position: center, 62% center; }
          }
        `;
        doc.head.appendChild(style);
      }
    } catch {}
    syncEmbeddedLanguage();
    frame.classList.add('ready');
    $('#game-screen .game-loading')?.remove();
  }

  function showEmbeddedGame() {
    const request = gameRequest();
    const key = request.season + ':' + request.cas;
    // Returning through the top-level Game tab resumes the mounted frame.
    // Opening a different season/case explicitly launches that request.
    if (!gameFrame || (request.explicit && key !== gameLaunchKey)) {
      const p = new URLSearchParams({
        portal: '1', embed: '1', lang: ['ru', 'en', 'uk'][lang], season: String(request.season)
      });
      if (request.cas) p.set('case', String(request.cas));
      const frame = document.createElement('iframe');
      frame.id = 'game-frame';
      frame.allowFullscreen = true;
      frame.setAttribute('allow', 'fullscreen');
      frame.title = T('Тёмный след — игра', 'Dark Trace — game', 'Темний слід — гра');
      frame.addEventListener('load', () => prepareEmbeddedGame(frame));
      gameFrame = frame;
      gameLaunchKey = key;
      frame.src = GAME + '/?' + p.toString();
      const loader = document.createElement('div');
      loader.className = 'game-loading';
      loader.setAttribute('role', 'status');
      loader.innerHTML = '<span class="loading-dot" aria-hidden="true"></span><span>' + T('Загрузка игры…', 'Loading game…', 'Завантаження гри…') + '</span>';
      $('#game-screen').replaceChildren(loader, frame);
    }
    syncEmbeddedLanguage();
  }

  function playLink(season = 0, label = '', cls = 'btn', withIcon = true) {
    const icon = withIcon ? icons.play : '';
    return '<a class="' + cls + '" href="' + gameURL(season) + '">' + icon + '<span>' + esc(label || T('Играть', 'Play', 'Грати')) + '</span></a>';
  }

  function silhouette() {
    return '<div class="silhouette-figure" aria-hidden="true">' + icons.silhouette + '<span class="qmark">?</span></div>';
  }

  function syncLine() {
    const msg = syncStatus === 'unavailable'
      ? T('Сохранения недоступны. Повторите синхронизацию в браузере, где играли.', 'Saves could not be read. Refresh in the browser where you played.', 'Збереження недоступні. Повторіть синхронізацію в браузері, де грали.')
      : syncStatus === 'synced'
        ? T('Прогресс синхронизирован с игрой.', 'Progress synced with the game.', 'Прогрес синхронізовано з грою.')
        : syncStatus === 'local'
          ? T('Прогресс хранится в вашем браузере на стороне игры.', 'Progress is stored in your browser on the game side.', 'Прогрес зберігається у вашому браузері на боці гри.')
          : T('Прогресс подтягивается из сохранений игры.', 'Progress is loaded from your game saves.', 'Прогрес завантажується зі збережень гри.');
    const dotClass = syncStatus === 'synced' ? 'synced' : syncStatus === 'unavailable' ? 'unavailable' : '';
    return '<div class="sync-line">' +
      '<span class="sync-info" aria-live="polite"><span class="sync-dot ' + dotClass + '" aria-hidden="true"></span><span>' + esc(msg) + '</span></span>' +
      '<button data-sync type="button">' + icons.refresh + '<span>' + T('Обновить прогресс', 'Refresh progress', 'Оновити прогрес') + '</span></button>' +
      '</div>';
  }

  function seasonCards() {
    return '<div class="cards">' + cities.map((c, i) => {
      const unlocked = openSeason(i);
      const k = count(i);
      const pct = (k / 11) * 100;
      const title = tr(c.city) + ' — ' + tr(c.title);
      const seasonTag = String(i + 1).padStart(2, '0');
      const badge = unlocked
        ? '<span class="season-badge open">S' + seasonTag + ' · ' + T('Открыт', 'Open', 'Відкрито') + '</span>'
        : '<span class="season-badge closed">' + icons.lock + 'S' + seasonTag + '</span>';
      const middle = !unlocked ? '<div class="silhouette-stage">' + silhouette() + '</div>' : '';
      const metaBottom = unlocked
        ? '<div class="progress-label"><span>' + k + ' / 11 ' + T('дел', 'cases', 'справ') + '</span>' +
          (k === 11 ? '<span class="complete-pill">' + T('Пройдено', 'Complete', 'Пройдено') + '</span>' : '') +
          '</div>' +
          '<div class="progress-track" role="progressbar" aria-label="' + title + '" aria-valuemin="0" aria-valuemax="11" aria-valuenow="' + k + '">' +
          '<i data-progress="' + pct + '" style="width:0%"></i></div>'
        : '<div class="locked-row">' + icons.lock + '<span>' + T('Закрыто', 'Locked', 'Закрито') + '</span></div>';

      const body =
        '<div class="cover" style="background-image:url(assets/' + c.img + ')"></div>' +
        badge +
        middle +
        '<div class="season-meta">' +
          '<h3>' + tr(c.city) + '</h3>' +
          '<p>' + tr(c.title) + '</p>' +
          '<div class="short-line"></div>' +
          metaBottom +
        '</div>';

      const styleAttr = 'style="--i:' + i + '"';
      return unlocked
        ? '<button class="season-card" data-season="' + i + '" ' + styleAttr + ' type="button" aria-label="' + title + '">' + body + '</button>'
        : '<article class="season-card locked" ' + styleAttr + ' aria-label="' + title + ' — ' + T('Закрыто. Завершите предыдущий сезон.', 'Locked. Finish the previous season.', 'Закрито. Завершіть попередній сезон.') + '">' + body + '</article>';
    }).join('') + '</div>';
  }

  function heading(kicker, title, desc) {
    return '<div class="page-heading">' +
      '<span class="page-kicker">' + esc(kicker) + '</span>' +
      '<h1>' + esc(title) + '</h1>' +
      '<p>' + esc(desc) + '</p>' +
      '</div>';
  }

  function home() {
    return '<section class="hero">' +
      '<div class="hero-bg" aria-hidden="true"></div>' +
      '<div class="hero-scrim" aria-hidden="true"></div>' +
      '<div class="hero-glow" aria-hidden="true"></div>' +
      '<canvas class="hero-rain" id="hero-rain" aria-hidden="true"></canvas>' +
      '<svg class="hero-thread-svg" viewBox="0 0 1440 620" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs><linearGradient id="threadGrad" x1="0%" y1="0%" x2="100%" y2="0%">' +
          '<stop offset="0%" stop-color="#c93632" stop-opacity="0.7"/>' +
          '<stop offset="45%" stop-color="#f0a448" stop-opacity="0.38"/>' +
          '<stop offset="100%" stop-color="#c93632" stop-opacity="0"/>' +
        '</linearGradient></defs>' +
        '<path d="M-40 165 Q 240 40, 480 185 T 980 265"/>' +
      '</svg>' +
      '<div class="hero-inner">' +
        '<div class="eyebrow">' + icons.magnifier + '<span>' + T('Детективная игра', 'Detective game', 'Детективна гра') + '</span></div>' +
        '<h1>' + T('ТЁМНЫЙ <span>СЛЕД</span>', 'DARK <span>TRACE</span>', 'ТЕМНИЙ <span>СЛІД</span>') + '</h1>' +
        '<p class="hero-sub">' + T('Пять городов. Пять сезонов. Одна тайна.', 'Five cities. Five seasons. One mystery.', 'П’ять міст. П’ять сезонів. Одна таємниця.') + '</p>' +
        '<div class="actions">' +
          playLink(0, T('Играть', 'Play', 'Грати')) +
          '<a class="btn secondary" href="#how">' + esc(titles[4][lang]) + '</a>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<section class="section home-seasons">' +
      '<div class="section-heading">' +
        '<h2>' + T('Все сезоны', 'All seasons', 'Усі сезони') + '</h2>' +
        '<span class="thread" aria-hidden="true">' +
          '<svg viewBox="0 0 600 14" preserveAspectRatio="none">' +
            '<path d="M0 9 Q 150 1, 300 8 T 600 6" fill="none" stroke="rgba(184,58,52,0.72)" stroke-width="1.4"/>' +
            '<path d="M0 6 Q 180 13, 360 6 T 600 9" fill="none" stroke="rgba(240,164,72,0.3)" stroke-width="1"/>' +
          '</svg>' +
        '</span>' +
      '</div>' +
      seasonCards() +
      syncLine() +
    '</section>';
  }

  function seasons() {
    let detail = '';
    if (seasonDetail >= 0 && openSeason(seasonDetail)) {
      const c = cities[seasonDetail];
      const n = count(seasonDetail);
      const pct = (n / 11) * 100;
      detail = '<div class="season-detail" id="season-detail">' +
        '<div class="photo" style="background-image:url(assets/' + c.img + ')"></div>' +
        '<div class="panel">' +
          '<h2>' + tr(c.city) + ' — ' + tr(c.title) + '</h2>' +
          '<p>' + tr(c.desc) + '</p>' +
          '<div class="progress-meta"><span>' + n + ' / 11 ' + T('раскрыто', 'solved', 'розкрито') + '</span><span>' + Math.round(pct) + '%</span></div>' +
          '<div class="progress-track"><i data-progress="' + pct + '" style="width:0%"></i></div>' +
          '<div class="actions">' +
            playLink(seasonDetail + 1, n === 11 ? T('Открыть сезон', 'Open season', 'Відкрити сезон') : T('Продолжить расследование', 'Continue investigation', 'Продовжити розслідування')) +
            '<button type="button" class="btn secondary" data-archive="' + seasonDetail + '">' + T('Архив дел', 'Case archive', 'Архів справ') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    return '<section class="page">' +
      heading(
        T('Материалы дела', 'Case files', 'Матеріали справи'),
        T('Сезоны', 'Seasons', 'Сезони'),
        T('Расследования открываются по порядку. Завершите предыдущий сезон, чтобы продолжить историю.', 'Investigations unlock in order. Finish the previous season to continue the story.', 'Розслідування відкриваються за порядком. Завершіть попередній сезон, щоб продовжити історію.')
      ) +
      detail +
      seasonCards() +
      syncLine() +
    '</section>';
  }

  function characters() {
    return '<section class="page">' +
      heading(
        T('Досье команды', 'Team dossiers', 'Досьє команди'),
        T('Персонажи', 'Characters', 'Персонажі'),
        T('Знакомьтесь с напарниками по мере прохождения. Личности будущих участников скрыты.', 'Meet your partners as you progress. Future teammates remain classified.', 'Знайомтеся з напарниками під час проходження. Особи майбутніх учасників приховані.')
      ) +
      '<div class="character-grid">' + person.map((p, i) => {
        const unlocked = p.unlock();
        const styleAttr = 'style="--i:' + i + '"';
        if (unlocked) {
          return '<article class="character" ' + styleAttr + '>' +
            '<div class="portrait ' + p.cls + '" style="background-image:url(assets/' + p.img + ');background-position:' + p.position + '" role="img" aria-label="' + tr(p.name) + '"></div>' +
            '<div class="bio">' +
              '<h3>' + tr(p.name) + '</h3>' +
              '<span class="role">' + tr(p.role) + '</span>' +
              '<p class="desc">' + tr(p.desc) + '</p>' +
            '</div>' +
          '</article>';
        }
        return '<article class="character locked" ' + styleAttr + '>' +
          '<div class="portrait closed">' + silhouette() + '</div>' +
          '<div class="bio">' +
            '<h3>' + T('Неизвестный союзник', 'Unknown ally', 'Невідомий союзник') + '</h3>' +
            '<span class="role">' + T('Засекречено', 'Classified', 'Засекречено') + '</span>' +
            '<p class="desc">' + T('Досье откроется по ходу истории.', 'Dossier unlocks as the story progresses.', 'Досьє відкриється за ходом історії.') + '</p>' +
          '</div>' +
        '</article>';
      }).join('') + '</div>' +
      syncLine() +
    '</section>';
  }

  function archiveRows() {
    const result = [];
    const q = query.trim().toLowerCase();
    cities.forEach((c, i) => {
      if (filter !== -1 && filter !== i) return;
      const unlocked = openSeason(i);
      if (!unlocked) {
        if (q) return;
        result.push(
          '<section class="archive-group">' +
            '<header><h2>' + tr(c.city) + '</h2><span class="lock-pill">' + icons.lock + '<span>' + T('Закрыто', 'Locked', 'Закрито') + '</span></span></header>' +
            '<div class="locked-message">' + T('Завершите предыдущий сезон, чтобы открыть архив.', 'Finish the previous season to unlock this archive.', 'Завершіть попередній сезон, щоб відкрити архів.') + '</div>' +
          '</section>'
        );
        return;
      }
      const rows = CASES[i].map((title, j) => {
        const isOpen = openCase(i, j);
        const isDone = done[i][j] === '1';
        const name = isOpen ? L(title) : T('Засекреченное дело', 'Classified case', 'Засекречена справа');
        if (q && !name.toLowerCase().includes(q)) return '';
        const statusCls = isDone ? 'solved' : isOpen ? 'open' : 'closed';
        const statusText = isDone ? T('Раскрыто', 'Solved', 'Розкрито') : isOpen ? T('Доступно', 'Available', 'Доступно') : T('Закрыто', 'Locked', 'Закрито');
        const inner =
          '<span class="case-no">' + String(j + 1).padStart(2, '0') + '</span>' +
          '<span class="case-title">' + esc(name) + '</span>' +
          '<span class="case-status ' + statusCls + '">' + statusText + '</span>';
        return isOpen
          ? '<a href="' + gameURL(i + 1, j + 1) + '" class="case-row available">' + inner + '</a>'
          : '<div class="case-row" aria-disabled="true">' + inner + '</div>';
      }).join('');
      if (rows) {
        result.push(
          '<section class="archive-group">' +
            '<header><h2>' + tr(c.city) + '</h2><span class="count-pill">' + count(i) + ' / 11</span></header>' +
            rows +
          '</section>'
        );
      }
    });
    return result.join('') || '<div class="empty-state">' + T('Ничего не найдено. Проверьте название или смените сезон.', 'No results. Check the title or change the season.', 'Нічого не знайдено. Перевірте назву або змініть сезон.') + '</div>';
  }

  function archive() {
    return '<section class="page">' +
      heading(
        T('Реестр расследований', 'Case registry', 'Реєстр розслідувань'),
        T('Архив расследований', 'Investigation archive', 'Архів розслідувань'),
        T('Открывайте доступные дела прямо из архива. Материалы следующих расследований скрыты до прохождения.', 'Open available cases directly from the archive. Future investigation materials are hidden until unlocked.', 'Відкривайте доступні справи прямо з архіву. Матеріали наступних розслідувань приховані до проходження.')
      ) +
      '<div class="archive-controls">' +
        '<div class="select-wrap">' +
          '<select id="filter" aria-label="' + T('Выбрать сезон', 'Select season', 'Обрати сезон') + '">' +
            '<option value="-1">' + T('Все сезоны', 'All seasons', 'Усі сезони') + '</option>' +
            cities.map((c, i) => '<option value="' + i + '" ' + (filter === i ? 'selected' : '') + '>' + tr(c.city) + '</option>').join('') +
          '</select>' +
        '</div>' +
        '<div class="search-wrap">' +
          icons.search +
          '<input id="search" type="search" aria-label="' + T('Поиск дела', 'Search cases', 'Пошук справи') + '" placeholder="' + T('Поиск по названию дела', 'Search by case title', 'Пошук за назвою справи') + '" value="' + esc(query) + '">' +
          (query ? '<button type="button" class="search-clear" id="search-clear" aria-label="' + T('Очистить', 'Clear', 'Очистити') + '">×</button>' : '') +
        '</div>' +
      '</div>' +
      '<div id="archive-rows">' + archiveRows() + '</div>' +
      syncLine() +
    '</section>';
  }

  function how() {
    const tracks = [['ru', 'Русский'], ['en', 'English'], ['uk', 'Українська']]
      .map((v, i) => '<track kind="subtitles" src="assets/tutorial-' + v[0] + '.vtt" srclang="' + v[0] + '" label="' + v[1] + '" ' + (i === lang ? 'default' : '') + '>')
      .join('');
    return '<section class="page video-guide">' +
      heading(
        T('Руководство игрока', 'Player guide', 'Посібник гравця'),
        T('Как играть', 'How to play', 'Як грати'),
        T('Посмотрите, как проходит расследование на примере первого дела. Без раскрытия виновного.', 'See how an investigation works using the first case. The culprit is not revealed.', 'Подивіться, як відбувається розслідування на прикладі першої справи. Без розкриття винного.')
      ) +
      '<section class="video-panel">' +
        '<div class="video-stage">' +
          // preload="none" avoids aborted media requests while navigating across routes
          '<video id="guide-video" controls playsinline preload="none" poster="assets/tutorial-poster.jpg" aria-label="' + T('Видеоинструкция', 'Video guide', 'Відеоінструкція') + '">' +
            '<source src="assets/tutorial.mp4" type="video/mp4">' +
            tracks +
            T('Ваш браузер не поддерживает видео.', 'Your browser does not support video.', 'Ваш браузер не підтримує відео.') +
          '</video>' +
          '<button type="button" class="video-play-overlay" id="video-overlay" aria-label="' + T('Запустить видео', 'Play video', 'Запустити відео') + '">' +
            '<span class="video-play-btn">' + icons.play + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="video-details">' +
          '<div class="video-chapter-heading">' +
            '<h2>' + T('Главы видео', 'Video chapters', 'Розділи відео') + '</h2>' +
            '<span>' + T('Субтитры · RU / EN / UA', 'Subtitles · RU / EN / UA', 'Субтитри · RU / EN / UA') + '</span>' +
          '</div>' +
          '<div class="video-chapters">' +
            videoChapters.map(([t, name]) =>
              '<button type="button" data-video-time="' + t + '"><small>0:' + String(t).padStart(2, '0') + '</small><span>' + tr(name) + '</span></button>'
            ).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="actions">' + playLink(0, T('Начать расследование', 'Start investigation', 'Почати розслідування')) + '</div>' +
    '</section>';
  }

  function initGuideVideo(resume = 0) {
    const video = $('#guide-video');
    if (!video) return;
    const overlay = $('#video-overlay');
    const langCode = ['ru', 'en', 'uk'][lang];

    const selectTrack = () => {
      Array.from(video.textTracks).forEach(track => {
        track.mode = track.language === langCode ? 'showing' : 'disabled';
      });
    };

    const updateActiveChapter = () => {
      const cur = video.currentTime || 0;
      let activeIdx = 0;
      for (let i = 0; i < videoChapters.length; i++) {
        if (cur >= videoChapters[i][0] - 0.3) activeIdx = i;
      }
      document.querySelectorAll('[data-video-time]').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === activeIdx && (cur > 0 || !video.paused));
      });
    };

    selectTrack();
    video.addEventListener('play', () => {
      overlay?.classList.add('hidden');
      selectTrack();
      updateActiveChapter();
    });
    video.addEventListener('pause', () => {
      if (video.currentTime === 0) overlay?.classList.remove('hidden');
    });
    video.addEventListener('ended', () => {
      overlay?.classList.remove('hidden');
    });
    video.addEventListener('timeupdate', updateActiveChapter);
    video.addEventListener('loadedmetadata', () => {
      selectTrack();
      if (resume > 0) {
        video.currentTime = Math.min(resume, video.duration || resume);
        overlay?.classList.add('hidden');
      }
      updateActiveChapter();
    }, { once: true });

    overlay?.addEventListener('click', () => {
      overlay.classList.add('hidden');
      video.play().catch(() => {});
    });
  }

  function teardownVideo() {
    const video = $('#guide-video');
    if (!video) return;
    try {
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach(s => s.removeAttribute('src'));
      video.load();
    } catch {}
  }

  function download() {
    return '<section class="page">' +
      heading(
        T('Доступ к игре', 'Game access', 'Доступ до гри'),
        T('Скачать', 'Download', 'Завантажити'),
        T('Выберите, как играть в «Тёмный след».', 'Choose how to play Dark Trace.', 'Оберіть, як грати в «Темний слід».')
      ) +
      '<div class="download-grid">' +
        '<article class="panel">' +
          '<div class="platform-icon">' + icons.globe + '</div>' +
          '<h2>' + T('Играть в браузере', 'Play in browser', 'Грати в браузері') + '</h2>' +
          '<p>' + T('Полная история доступна без установки. Сохранения находятся в вашем браузере.', 'The full story is available without installation. Saves stay in your browser.', 'Повна історія доступна без встановлення. Збереження знаходяться у вашому браузері.') + '</p>' +
          playLink(0, T('Открыть игру', 'Open game', 'Відкрити гру')) +
        '</article>' +
        '<article class="panel">' +
          '<div class="platform-icon">' + icons.desktop + '</div>' +
          '<h2>Windows</h2>' +
          '<p>' + T('Офлайн-версия готовится. Установщик появится здесь после финальной проверки.', 'The offline version is planned. The installer will be available here after final testing.', 'Офлайн-версія готується. Інсталятор з’явиться тут після фінальної перевірки.') + '</p>' +
          '<span class="soon-pill">' + T('Скоро', 'Coming soon', 'Незабаром') + '</span>' +
        '</article>' +
      '</div>' +
    '</section>';
  }

  function about() {
    return '<section class="page">' +
      heading(
        T('История создания', 'About', 'Історія створення'),
        T('О проекте', 'About the project', 'Про проєкт'),
        T('Тёмный след — сюжетное детективное приключение в нуарной атмосфере.', 'Dark Trace is a story-driven detective adventure with a noir atmosphere.', 'Темний слід — сюжетна детективна пригода в нуарній атмосфері.')
      ) +
      '<article class="panel about-panel">' +
        '<div class="about-copy">' +
          '<h2>' + T('Пять городов. Одна тайна.', 'Five cities. One mystery.', 'П’ять міст. Одна таємниця.') + '</h2>' +
          '<p>' + T('История начинается в Никополе, где независимые на первый взгляд расследования постепенно складываются в единую цепь. Игрок исследует локации, проверяет версии и сопоставляет улики.', 'The story begins in Nikopol, where seemingly independent investigations gradually form a single chain. Players explore locations, test theories and connect evidence.', 'Історія починається в Нікополі, де на перший погляд незалежні розслідування поступово складаються в єдиний ланцюг. Гравець досліджує локації, перевіряє версії та зіставляє докази.') + '</p>' +
          '<p class="credits">' + T('Авторская концепция — SizerS. Проект создан как фанатская вымышленная история, не связанная с владельцами упомянутых франшиз.', 'Original project concept — SizerS. An unofficial fictional fan project, not affiliated with the owners of referenced franchises.', 'Авторська концепція — SizerS. Проєкт створено як неофіційну вигадану фанатську історію, не пов’язану з власниками згаданих франшиз.') + '</p>' +
          playLink(0, T('Играть', 'Play', 'Грати')) +
        '</div>' +
        '<div class="about-media">' +
          '<img src="assets/man-banner.webp" alt="' + T('Нуарная иллюстрация города', 'Noir city illustration', 'Нуарна ілюстрація міста') + '">' +
        '</div>' +
      '</article>' +
    '</section>';
  }

  const views = { home, seasons, characters, archive, how, download, about };

  function initRain() {
    if (rainStop) { rainStop(); rainStop = null; }
    const canvas = $('#hero-rain');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const drops = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops.length = 0;
      const count = Math.min(85, Math.floor(width / 18));
      for (let i = 0; i < count; i++) {
        drops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: 12 + Math.random() * 20,
          speed: 320 + Math.random() * 280,
          alpha: 0.08 + Math.random() * 0.16
        });
      }
    };

    let last = performance.now();
    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        ctx.lineWidth = 1;
        for (const d of drops) {
          ctx.strokeStyle = `rgba(218, 224, 219, ${d.alpha})`;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.len * 0.18, d.y + d.len);
          ctx.stroke();
          d.y += d.speed * dt;
          d.x -= d.speed * 0.18 * dt;
          if (d.y > height + 30) {
            d.y = -30 - Math.random() * 60;
            d.x = Math.random() * (width + 120);
          }
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(frame);

    rainStop = () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }

  function animateProgressBars() {
    requestAnimationFrame(() => {
      document.querySelectorAll('[data-progress]').forEach(el => {
        el.style.width = el.dataset.progress + '%';
      });
    });
  }

  function closeMenu() {
    $('#nav').classList.remove('open');
    $('#nav-backdrop').classList.remove('open');
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
  }

  function render(animate = true) {
    teardownVideo();
    if (rainStop) { rainStop(); rainStop = null; }

    document.documentElement.lang = ['ru', 'en', 'uk'][lang];
    document.title = T('Тёмный след — официальный сайт', 'Dark Trace — official website', 'Темний слід — офіційний сайт');
    $('.skip').textContent = T('К содержанию', 'Skip to content', 'До вмісту');
    $('.wordmark').setAttribute('aria-label', T('Тёмный след', 'Dark Trace', 'Темний слід'));
    $('#nav').setAttribute('aria-label', T('Навигация', 'Navigation', 'Навігація'));
    $('.languages').setAttribute('aria-label', T('Язык', 'Language', 'Мова'));
    $('#menu-toggle').setAttribute('aria-label', T('Меню', 'Menu', 'Меню'));
    $('#logo-main').textContent = T('ТЁМНЫЙ', 'DARK', 'ТЕМНИЙ');
    $('#logo-gold').textContent = T('СЛЕД', 'TRACE', 'СЛІД');

    const navOrder = ['home', 'game', 'seasons', 'characters', 'archive', 'how', 'download', 'about'];
    $('#nav').innerHTML = navOrder.map(t =>
      '<a href="#' + t + '"' + (currentPage === t ? ' aria-current="page"' : '') + '>' + tr(titles[tabs.indexOf(t)]) + '</a>'
    ).join('');

    document.querySelectorAll('[data-language]').forEach(b =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.language) === lang))
    );

    const content = $('#content');
    const playing = currentPage === 'game';
    document.body.classList.toggle('game-open', playing);
    content.hidden = playing;
    $('#game-screen').hidden = !playing;
    $('#footer').hidden = playing;

    if (playing) {
      content.innerHTML = '';
      showEmbeddedGame();
    } else {
      content.innerHTML = views[currentPage]();
      if (animate) {
        content.classList.remove('view-enter');
        void content.offsetWidth;
        content.classList.add('view-enter');
      }
      // Keep the frame alive while other portal sections are displayed.
      syncEmbeddedLanguage();
    }

    $('#footer').className = 'footer';
    $('#footer').innerHTML =
      '<span>' + T('ТЁМНЫЙ СЛЕД · 18+ · Вымышленная история', 'DARK TRACE · 18+ · Fictional story', 'ТЕМНИЙ СЛІД · 18+ · Вигадана історія') + '</span>';

    initGuideVideo();
    initRain();
    animateProgressBars();
  }

  function pageChange(next) {
    currentPage = next;
    applySnapshot(false);
    closeMenu();
    render(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // Spotlight hover coordinates for unlocked season cards
  document.addEventListener('pointermove', e => {
    const card = e.target.closest('.season-card:not(.locked)');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
    card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
  }, { passive: true });

  // Header scroll elevation
  window.addEventListener('scroll', () => {
    $('#site-header').classList.toggle('scrolled', window.scrollY > 14);
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    consumeHash();
    pageChange(currentPage);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', e => {
    if (e.target.closest('.skip')) {
      e.preventDefault();
      $(currentPage === 'game' ? '#game-screen' : '#content').focus();
      return;
    }
    if (e.target.closest('#nav a')) closeMenu();
    const langBtn = e.target.closest('[data-language]');
    if (langBtn) {
      const resume = $('#guide-video')?.currentTime || 0;
      lang = Number(langBtn.dataset.language);
      storage.set('dtPortalLang', String(lang));
      render(false);
      if (resume) initGuideVideo(resume);
      return;
    }

    if (e.target.closest('#menu-toggle')) {
      const open = $('#nav').classList.toggle('open');
      $('#nav-backdrop').classList.toggle('open', open);
      $('#menu-toggle').setAttribute('aria-expanded', String(open));
      return;
    }

    if (e.target.closest('#nav-backdrop')) {
      closeMenu();
      return;
    }

    if (e.target.closest('#search-clear')) {
      query = '';
      const input = $('#search');
      if (input) { input.value = ''; input.focus(); }
      e.target.closest('#search-clear').remove();
      $('#archive-rows').innerHTML = archiveRows();
      return;
    }

    const season = e.target.closest('[data-season]');
    if (season) {
      const i = +season.dataset.season;
      if (!openSeason(i)) return;
      seasonDetail = i;
      if (currentPage === 'seasons') {
        render(false);
        $('#season-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        location.hash = 'seasons';
      }
      return;
    }

    if (e.target.closest('[data-sync]')) {
      syncProgress();
      return;
    }

    const arch = e.target.closest('[data-archive]');
    if (arch) {
      filter = +arch.dataset.archive;
      query = '';
      location.hash = 'archive';
      return;
    }

    const chapter = e.target.closest('[data-video-time]');
    if (chapter) {
      const video = $('#guide-video');
      const overlay = $('#video-overlay');
      if (video) {
        overlay?.classList.add('hidden');
        document.querySelectorAll('[data-video-time]').forEach(btn =>
          btn.classList.toggle('active', btn === chapter)
        );
        const target = Number(chapter.dataset.videoTime);
        const seek = () => {
          try {
            video.currentTime = Math.min(target, isFinite(video.duration) ? video.duration : target);
          } catch {}
          video.play().catch(() => {});
        };
        if (video.readyState >= 1) {
          seek();
        } else {
          video.addEventListener('loadedmetadata', seek, { once: true });
          video.load();
        }
      }
      return;
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'filter') {
      filter = Number(e.target.value);
      $('#archive-rows').innerHTML = archiveRows();
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'search') {
      query = e.target.value;
      const wrap = e.target.closest('.search-wrap');
      const existing = $('#search-clear');
      if (query && !existing && wrap) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'search-clear';
        btn.className = 'search-clear';
        btn.setAttribute('aria-label', T('Очистить', 'Clear', 'Очистити'));
        btn.textContent = '×';
        wrap.appendChild(btn);
      } else if (!query && existing) {
        existing.remove();
      }
      $('#archive-rows').innerHTML = archiveRows();
    }
  });

  if (!returned) applySnapshot(false);
  render(true);

  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      applySnapshot(false);
      render(false);
    }
  });
})();
