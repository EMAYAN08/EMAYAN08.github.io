// Theme (system/light/dark + circular wipe), drawer, scroll-spy, expand-all, reveal, dot heatmap.
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var seg = document.querySelectorAll('.seg input[name="theme"]');

  function resolved(mode) { return mode === 'dark' || (mode === 'system' && mq.matches) ? 'dark' : 'light'; }
  function paint(mode) {
    root.dataset.mode = mode;
    root.dataset.theme = resolved(mode);
    seg.forEach(function (b) { b.checked = b.value === mode; });
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = root.dataset.theme === 'dark' ? '#0c0c0f' : '#ffffff';
  }
  function setMode(mode, x, y) {
    try { localStorage.setItem('theme', mode); } catch (e) {}
    var changes = resolved(mode) !== root.dataset.theme;
    if (!changes || !document.startViewTransition || reduce.matches) { paint(mode); return; }
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var t = document.startViewTransition(function () { paint(mode); });
    t.ready.then(function () {
      root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 550, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    });
  }
  paint(root.dataset.mode || 'system');
  var lastPt = null;
  document.querySelectorAll('.seg label').forEach(function (l) { l.addEventListener('pointerdown', function (ev) { lastPt = [ev.clientX, ev.clientY]; }); });
  seg.forEach(function (b) {
    b.addEventListener('change', function () {
      var r = b.parentNode.getBoundingClientRect();
      var pt = lastPt || [r.left + r.width / 2, r.top + r.height / 2]; lastPt = null;
      setMode(b.value, pt[0], pt[1]);
    });
  });
  mq.addEventListener && mq.addEventListener('change', function () { if (root.dataset.mode === 'system') paint('system'); });

  // drawer (mobile)
  var side = document.getElementById('side');
  var menu = document.querySelector('.bar__menu');
  function drawer(open) {
    if (!side || !menu) return;
    side.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    if (open) { var f = side.querySelector('.side__nav a'); f && f.focus(); }
  }
  if (menu) menu.addEventListener('click', function () { drawer(menu.getAttribute('aria-expanded') !== 'true'); });
  if (side) side.addEventListener('click', function (e) { if (e.target.closest('a') && side.classList.contains('open')) drawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && side && side.classList.contains('open')) { drawer(false); menu.focus(); } });
  document.addEventListener('click', function (e) { if (side && side.classList.contains('open') && !side.contains(e.target) && !menu.contains(e.target)) drawer(false); });

  // scroll-spy
  var links = {};
  document.querySelectorAll('.side__nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        links[x.target.id] && links[x.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); s && spy.observe(s); });

    // reveal
    var rv = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); rv.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.hero, .aff, .stats, .sec').forEach(function (el) { el.classList.add('rv'); rv.observe(el); });
  }

  // expand all experience
  var ex = document.getElementById('expand');
  if (ex) ex.addEventListener('click', function () {
    var ds = document.querySelectorAll('#experience details');
    var open = !Array.prototype.every.call(ds, function (d) { return d.open; });
    ds.forEach(function (d) { d.open = open; });
    ex.textContent = open ? 'collapse all →' : 'expand all →';
  });

  // years of experience, counted from data-exp-start (YYYY-MM, the first cloud/DevOps role) to today
  // exp:start
  function expSpan(start, now) {
    var p = String(start).split('-'), y = +p[0], m = +p[1];
    var months = Math.max(0, (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m));
    var yrs = Math.floor(months / 12), mos = months % 12;
    var names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var text = yrs >= 1 ? yrs + '+ ' + (yrs === 1 ? 'yr' : 'yrs') : Math.max(1, mos) + ' ' + (Math.max(1, mos) === 1 ? 'mo' : 'mos');
    var span = (yrs ? yrs + (yrs === 1 ? ' yr ' : ' yrs ') : '') + mos + (mos === 1 ? ' mo' : ' mos') + ' since ' + names[m - 1] + ' ' + y;
    return { months: months, text: text, title: span };
  }
  // exp:end
  document.querySelectorAll('[data-exp-start]').forEach(function (el) {
    var r = expSpan(el.getAttribute('data-exp-start'), new Date());
    if (el.textContent !== r.text) el.textContent = r.text;
    el.title = r.title;
  });

  // project grid pagination (progressive enhancement: without JS every card shows)
  var grid = document.getElementById('pgrid');
  if (grid) (function () {
    var cards = Array.prototype.slice.call(grid.children);
    var page = 0, size = 0;
    var wrap = document.createElement('div');
    wrap.className = 'pager';
    wrap.innerHTML = '<p class="pager__s" id="pager-s" aria-live="polite"></p><nav class="pager__nav" aria-label="Project pages"></nav>';
    grid.parentNode.insertBefore(wrap, grid.nextSibling);
    var status = wrap.querySelector('.pager__s'), nav = wrap.querySelector('nav');
    var arrow = function (d) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + (d < 0 ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5') + '"/></svg>'; };
    // 2 columns once the content column fits two 17rem cards (about 626px of viewport); read from a media query to avoid a forced layout
    var two = window.matchMedia('(min-width: 626px)');
    function perPage() { return two.matches ? 6 : 3; }
    function pages() { return Math.max(1, Math.ceil(cards.length / size)); }
    function render(focusSel) {
      var n = pages();
      if (page > n - 1) page = n - 1;
      var from = page * size, to = Math.min(cards.length, from + size);
      cards.forEach(function (c, i) { c.hidden = i < from || i >= to; });
      status.textContent = 'Showing ' + (from + 1) + '–' + to + ' of ' + cards.length;
      grid.setAttribute('aria-describedby', 'pager-s');
      wrap.hidden = n < 2;
      var h = '<button type="button" data-go="prev" aria-label="Previous page"' + (page === 0 ? ' aria-disabled="true"' : '') + '>' + arrow(-1) + '</button><ul>';
      for (var i = 0; i < n; i++) h += '<li><button type="button" data-go="' + i + '" aria-label="Page ' + (i + 1) + ' of ' + n + '"' + (i === page ? ' aria-current="page"' : '') + '>' + (i + 1) + '</button></li>';
      h += '</ul><button type="button" data-go="next" aria-label="Next page"' + (page === n - 1 ? ' aria-disabled="true"' : '') + '>' + arrow(1) + '</button>';
      nav.innerHTML = h;
      if (focusSel) { var f = nav.querySelector(focusSel); f && f.focus(); }
      try { sessionStorage.setItem('projPage', String(page)); } catch (e) {}
    }
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
      var go = b.dataset.go, before = page;
      page = go === 'prev' ? page - 1 : go === 'next' ? page + 1 : +go;
      if (page === before) return;
      render(go === 'prev' || go === 'next' ? '[data-go="' + go + '"]' : '[data-go="' + page + '"]');
      var top = grid.getBoundingClientRect().top;
      if (top < 0) grid.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
    });
    var q = new URLSearchParams(location.search).get('p'), saved = null;
    try { saved = sessionStorage.getItem('projPage'); } catch (e) {}
    size = perPage();
    page = q ? Math.max(0, (parseInt(q, 10) || 1) - 1) : saved ? parseInt(saved, 10) || 0 : 0;
    render();
    var onSize = function () { var s = perPage(); if (s === size) return; var first = page * size; size = s; page = Math.floor(first / size); render(); };
    two.addEventListener ? two.addEventListener('change', onSize) : two.addListener(onSize);
  })();

  // GitHub contribution chart: tooltip on hover/focus, arrow-key navigation (roving tabindex)
  var grid = document.getElementById('ghc-grid');
  var tip = document.getElementById('ghc-tip');
  var box = document.getElementById('ghc');
  if (!grid || !tip || !box) return;
  var cells = Array.prototype.slice.call(grid.children);
  function show(c) {
    tip.textContent = c.getAttribute('aria-label');
    tip.hidden = false;
    var br = box.getBoundingClientRect(), cr = c.getBoundingClientRect();
    var x = cr.left - br.left + cr.width / 2;
    var half = tip.offsetWidth / 2;
    x = Math.max(half, Math.min(br.width - half, x));
    tip.style.left = x + 'px';
    tip.style.top = (cr.top - br.top) + 'px';
    c.setAttribute('aria-describedby', 'ghc-tip');
  }
  function hide(c) { tip.hidden = true; if (c) c.removeAttribute('aria-describedby'); }
  cells.forEach(function (c, i) {
    c.addEventListener('mouseenter', function () { show(c); });
    c.addEventListener('focus', function () {
      cells.forEach(function (o) { o.tabIndex = o === c ? 0 : -1; });
      show(c);
      c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    c.addEventListener('mouseleave', function () { if (document.activeElement !== c) hide(c); });
    c.addEventListener('blur', function () { hide(c); });
  });
  grid.addEventListener('keydown', function (e) {
    var i = cells.indexOf(document.activeElement);
    if (i < 0) return;
    var n = { ArrowDown: i + 1, ArrowUp: i - 1, ArrowRight: i + 7, ArrowLeft: i - 7, Home: 0, End: cells.length - 1 }[e.key];
    if (n === undefined) { if (e.key === 'Escape') hide(cells[i]); return; }
    e.preventDefault();
    if (n >= 0 && n < cells.length) cells[n].focus();
  });
  var sc = document.getElementById('ghc-scroll');
  window.addEventListener('resize', function () { if (!tip.hidden) hide(); });
  if (sc) sc.addEventListener('scroll', function () { if (!tip.hidden) hide(); }, { passive: true });
})();
