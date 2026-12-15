// Theme toggle, mobile menu, scroll-spy, Halifax clock, contribution heatmap. No dependencies.
(function () {
  var root = document.documentElement;

  // theme
  var themeBtn = document.querySelector('.nav__theme');
  function syncTheme() { if (themeBtn) themeBtn.setAttribute('aria-pressed', root.dataset.theme === 'dark' ? 'true' : 'false'); }
  syncTheme();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme();
  });

  // mobile menu
  var menuBtn = document.querySelector('.nav__menu');
  var links = document.getElementById('nav-links');
  function setMenu(open) {
    if (!menuBtn || !links) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Close' : 'Menu';
    links.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = links.querySelector('a'); if (f) f.focus(); }
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  if (links) links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });

  // scroll-spy
  if ('IntersectionObserver' in window && links) {
    var map = {};
    links.querySelectorAll('a[href^="#"]').forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(map).forEach(function (k) { map[k].removeAttribute('aria-current'); });
        var a = map[en.target.id]; if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Halifax clock
  var clock = document.getElementById('clock');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Halifax', hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'short' });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 30000);
  }

  // heatmap
  var heat = document.getElementById('heat');
  if (!heat) return;
  fetch('assets/contrib.json').then(function (r) { return r.json(); }).then(function (d) {
    var days = d.days;
    var narrow = window.matchMedia && matchMedia('(max-width: 640px)').matches;
    if (narrow && days.length > 182) days = days.slice(-182); // last 26 weeks on phones so cells stay legible
    var cap = document.getElementById('heat-range'); if (cap) cap.textContent = narrow ? 'Showing the last 26 weeks' : 'Showing the last 12 months';
    var max = Math.max.apply(null, days.map(function (x) { return x[1]; })) || 1;
    var first = new Date(days[0][0] + 'T00:00:00').getDay();
    heat.style.setProperty('--weeks', Math.ceil((first + days.length) / 7));
    var frag = document.createDocumentFragment();
    for (var p = 0; p < first; p++) { var s = document.createElement('i'); s.style.visibility = 'hidden'; frag.appendChild(s); }
    days.forEach(function (x) {
      var c = document.createElement('i');
      c.dataset.l = x[1] === 0 ? 0 : Math.min(4, Math.ceil((x[1] / max) * 4));
      c.title = x[1] + ' on ' + x[0];
      frag.appendChild(c);
    });
    heat.appendChild(frag);
    var t = document.getElementById('gh-total'); if (t) t.textContent = d.total;
  }).catch(function () { heat.hidden = true; });
})();
