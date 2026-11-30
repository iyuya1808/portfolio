/* ============================================================
   英語の辞書。日本語は HTML がソース。ページには読み込まず、
   scripts/build-en.mjs が en/index.html を作るときにだけ使う。
   ============================================================ */
(function () {
  var EN = {
    meta: { description: 'Portfolio of Yuya Itonaga, third-year engineering student at Keio University and head of Technophere Inc. Started writing game guides in junior high; the media he runs has passed 20 million page views. Builds apps like BrawlTech, KPass and ZeroShot, and WordPress plugins.' },
    nav: { top: 'Back to top', chapters: 'Chapters', menu: 'Menu', story: 'Beginnings', works: 'Work', media: 'Game Labs', tools: 'Tools', contact: 'Contact' },
    cover: {
      statement: 'Write it, build it, ship it.',
      sub: 'I started writing game guides in junior high. The media I run has passed 20 million page views, and I build apps too.',
      role: 'Third-year, Faculty of Science and Technology, Keio University / Head of Technophere Inc.',
      cue: 'Scroll'
    },
    story: {
      title: 'Beginnings',
      p1: 'In 2021 I started writing strategy guides for people stuck on the same game as me. In August 2023, in my last year of high school, I founded Technophere, and in October 2026 it became Technophere Inc. Design, implementation, store release and improving things after launch: I do it with my own hands.',
      photoAlt: 'Yuya Itonaga sitting on a bench in the lounge at Keio Yagami Campus'
    },
    tl: {
      '2018_04': 'Enrolled at Keio Shonan Fujisawa Junior High School',
      '2021_01': 'Started running several game strategy sites on <a href="https://gamerch.com/" target="_blank" rel="noopener noreferrer">Gamerch</a>',
      '2021_04': 'Enrolled at Keio Shonan Fujisawa Senior High School',
      '2022_02': 'Wrote 100+ articles as a contract writer for <a href="https://gamepedia.jp/" target="_blank" rel="noopener noreferrer">Gamepedia</a>',
      '2023_08': 'Founded Technophere',
      '2024_03': "Won the Principal's Award for a school film shot with drones",
      '2024_04': 'Enrolled at Keio University, Faculty of Science and Technology',
      '2024_06': 'Started an internship at Taiziii, a startup',
      '2025_08': 'Released BrawlTech, a Brawl Stars strategy app',
      '2025_09': 'Started building websites for businesses',
      '2025_12': 'Released KPass, a study app for Keio students',
      '2026_04': 'Started as a DX mentor at Life is Tech!',
      '2026_07a': 'Started as an iPhone app development mentor for teens at Life is Tech! (100+ hours of training)',
      '2026_07b': 'Appointed Google AI Student Ambassador',
      '2026_10': 'Incorporated as Technophere Inc.',
      '2026_10b': 'Reached the final stage of the <a href="https://odhackathon.metro.tokyo.lg.jp/" target="_blank" rel="noopener noreferrer">Tokyo Open Data Hackathon 2026</a> (developer)',
      '2026_10c': 'Won the Audience Award (1st in participant votes) at <a href="https://jphacks.com/" target="_blank" rel="noopener noreferrer">JPHACKS 2026</a> (developer)',
      nowYear: 'Now',
      now: 'Third-year, Department of System Design Engineering, Keio University'
    },
    teach: {
      title: 'Teaching',
      youth: { dt: 'For teens', dd: 'iPhone app development mentor at Life is Tech, with 100+ hours of training. At hackathons I work alongside each team until their app takes shape' },
      biz: { dt: 'For companies', dd: 'DX mentor at Life is Tech, helping working people bring AI and tools into their jobs' }
    },
    works: {
      title: 'Work', lead: 'Apps I designed and built, and web projects I helped create.', stack: 'Built with',
      brawltech: { what: 'A strategy companion for Brawl Stars', desc: 'From match data collected by Brawl Stars Lab, it shows which brawlers are winning on the maps live right now. Win rates per map, a ban/pick helper and match analysis, all in one app. Built in Flutter for iOS and Android.' },
      kpass: { what: 'Classes and assignments in one place for Keio students', desc: "Timetables, assignments and campus maps in one app for Keio students, with a tool to find available classrooms. On iPhone, students can import timetables and assignments from K-LMS when needed. Released in December 2025." },
      zeroshot: { what: 'A camera that shoots portrait and landscape at once', desc: 'One tap saves both a portrait and a landscape frame, and the phone picks the shot with the least blur and no closed eyes. Released in September 2026.', alt0: 'ZeroShot camera screen, capturing portrait and landscape at once', alt1: 'ZeroShot candidates screen, with the best shot picked automatically' },
      more: 'More',
      juggly: { desc: "An iPhone app that turns free time on your calendar into suggestions to share over email or chat. Available on the App Store." },
      dewtime: { desc: "An iPhone timer for getting ready in the morning. Finish on time to grow your aquarium." },
      quotamenu: { desc: "Check remaining AI service quotas and reset times from the Mac menu bar." },
      campus: { name: "Keio Campus Guide", desc: "A website covering Keio admissions, the academic calendar, campus information and student clubs." },
      mimishare: { desc: 'Rent a Disney headband for just the day of your visit. Booking to checkout built in Next.js and Stripe' },
      alg: { desc: 'A WordPress plugin that builds store links in the block editor. In the official plugin directory' },
      pfg: { desc: 'A plugin that deploys your own themes and plugins to production with one click in the admin' },
      lemon: { desc: 'An AI platform for Lemon, the engineering club at Keio. I built the frontend and UI' }
    },
    media: {
      title: 'Game Labs and numbers', lead: 'One WordPress site per game, with encyclopedias and rankings updated automatically from official APIs and game data. The core business of Technophere.',
      totalNote: 'Total page views (August 1, 2023 to November 29, 2026)',
      peakLabel: 'Best month, page views', peakNote: 'May 2024, all sites',
      labsLabel: 'Active Game Labs', labsNote: 'One site per game',
      clicksLabel: 'Search clicks, last 28 days', clicksNote: 'game.technophere.com, 5,795,573 impressions',
      note: 'Google Analytics covers 14 sites for both total and peak monthly page views: 11 Game Labs, the Game Labs hub, the Technophere blog and App Gallery. Search clicks and impressions are from Google Search Console for November 1–28, 2026.',
      hubLink: 'Open game.technophere.com',
      labs: {
        brawlstars: 'Brawler tier list and win rates by map and mode', tsumtsum: 'Gacha news and Tsum rankings', msfs: 'Aircraft encyclopedia, add-ons and airport data',
        efootball: 'Player and manager database with a training simulator', clashroyale: 'Card encyclopedia and deck usage and win rates from the official API',
        cs: 'City-building guides and mods', nte: 'Character and disc stats and gacha schedule, auto-updated from game data',
        prospi: "Player data and event guides",
        monst: "Monster encyclopedia and quest guides",
        pazudora: "Monster encyclopedia, Awoken Skills and leader multiplier rankings",
        gta6: "Vehicle guides and in-game activities",
        blog: 'A blog on tech and everyday life', app: 'A gallery of Technophere apps and their docs'
      }
    },
    tools: {
      title: 'Tools',
      p1: 'AI is at the center of how I build. I switch between Claude Code, Codex and Cursor for each project, and read the code with my own eyes at the end. Apps in Swift and Flutter, the web in WordPress and Next.js. I check the numbers in Search Console and Analytics every day.',
      app: 'Apps', infra: 'Infra', growth: 'Growth', other: 'Also', otherValue: 'Video editing, drone piloting'
    },
    contact: {
      title: 'The next idea', lead: 'For project or work inquiries, use the contact form or find me on X.',
      form: 'Contact form',
      biz: 'I also build websites for businesses. <a href="https://technophere.com/web-production/" target="_blank" rel="noopener noreferrer">About the service</a>'
    },
    footer: { copy: '© 2026 Yuya Itonaga / Technophere Inc.' }
  };

  var ja = { text: {}, html: {}, aria: {}, alt: {}, meta: '' };
  function get(obj, key) { return key.split('.').reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, obj); }

  function cacheJa() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) { if (!(el.dataset.i18n in ja.text)) ja.text[el.dataset.i18n] = el.textContent; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { if (!(el.dataset.i18nHtml in ja.html)) ja.html[el.dataset.i18nHtml] = el.innerHTML; });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { if (!(el.dataset.i18nAria in ja.aria)) ja.aria[el.dataset.i18nAria] = el.getAttribute('aria-label') || ''; });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { if (!(el.dataset.i18nAlt in ja.alt)) ja.alt[el.dataset.i18nAlt] = el.getAttribute('alt') || ''; });
    var m = document.querySelector('meta[name="description"]'); if (m) ja.meta = m.getAttribute('content') || '';
  }

  function setLang(lang) {
    var en = lang === 'en';
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var v = en ? get(EN, el.dataset.i18n) : ja.text[el.dataset.i18n]; if (v !== undefined) el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var v = en ? get(EN, el.dataset.i18nHtml) : ja.html[el.dataset.i18nHtml]; if (v !== undefined) el.innerHTML = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var v = en ? get(EN, el.dataset.i18nAria) : ja.aria[el.dataset.i18nAria]; if (v !== undefined) el.setAttribute('aria-label', v); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { var v = en ? get(EN, el.dataset.i18nAlt) : ja.alt[el.dataset.i18nAlt]; if (v !== undefined) el.setAttribute('alt', v); });
    var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', en ? EN.meta.description : ja.meta);
    var btn = document.getElementById('langToggle');
    if (btn) { btn.querySelector('span').textContent = en ? 'JA' : 'EN'; btn.setAttribute('aria-label', en ? '日本語に切り替える' : 'Switch to English'); }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  document.addEventListener('DOMContentLoaded', function () {
    cacheJa();
    if (document.documentElement.getAttribute('data-lang-pending') === 'en') { setLang('en'); document.documentElement.removeAttribute('data-lang-pending'); }
    var btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', function () { setLang(document.documentElement.lang === 'en' ? 'ja' : 'en'); });
  });
  window.setLang = setLang;
})();
