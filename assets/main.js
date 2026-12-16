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

  // project grid: tag filters + pagination, 4 cards per page (progressive enhancement: without JS every card shows)
  var grid = document.getElementById('pgrid');
  if (grid) (function () {
    var cards = Array.prototype.slice.call(grid.children);
    var pills = Array.prototype.slice.call(document.querySelectorAll('.filters .fpill'));
    var PER = 4, page = 0, filter = 'all';
    var wrap = document.createElement('div');
    wrap.className = 'pager';
    wrap.innerHTML = '<p class="pager__s" id="pager-s" aria-live="polite"></p><nav class="pager__nav" aria-label="Project pages"></nav>';
    grid.parentNode.insertBefore(wrap, grid.nextSibling);
    var status = wrap.querySelector('.pager__s'), nav = wrap.querySelector('nav');
    var arrow = function (d) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + (d < 0 ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5') + '"/></svg>'; };
    function matches(c) { return filter === 'all' || (' ' + (c.getAttribute('data-tags') || '') + ' ').indexOf(' ' + filter + ' ') !== -1; }
    function list() { return cards.filter(matches); }
    function pages() { return Math.max(1, Math.ceil(list().length / PER)); }
    function render(focusSel, animate) {
      var m = list(), n = pages();
      if (page > n - 1) page = n - 1;
      if (page < 0) page = 0;
      var from = page * PER, to = Math.min(m.length, from + PER);
      cards.forEach(function (c) { c.hidden = true; });
      m.forEach(function (c, i) { c.hidden = i < from || i >= to; });
      grid.setAttribute('data-ready', '');
      var label = filter === 'all' ? '' : ' · ' + ((pills.filter(function (p) { return p.dataset.filter === filter; })[0] || {}).textContent || '').replace(/, \d+ projects?$/, '').replace(/\d+$/, '').trim();
      status.textContent = (m.length ? 'Showing ' + (from + 1) + '–' + to + ' of ' + m.length : 'No projects') + label;
      grid.setAttribute('aria-describedby', 'pager-s');
      wrap.hidden = n < 2;
      var h = '<button type="button" data-go="prev" aria-label="Previous page"' + (page === 0 ? ' aria-disabled="true"' : '') + '>' + arrow(-1) + '</button><ul>';
      for (var i = 0; i < n; i++) h += '<li><button type="button" data-go="' + i + '" aria-label="Page ' + (i + 1) + ' of ' + n + '"' + (i === page ? ' aria-current="page"' : '') + '>' + (i + 1) + '</button></li>';
      h += '</ul><button type="button" data-go="next" aria-label="Next page"' + (page === n - 1 ? ' aria-disabled="true"' : '') + '>' + arrow(1) + '</button>';
      nav.innerHTML = h;
      if (focusSel) {
        var f = nav.querySelector(focusSel);
        // a prev/next button that just became disabled hands focus to the current page number
        if (f && f.getAttribute('aria-disabled') === 'true') f = nav.querySelector('[aria-current="page"]');
        f && f.focus({ preventScroll: true });
      }
      pills.forEach(function (p) { p.setAttribute('aria-pressed', p.dataset.filter === filter ? 'true' : 'false'); });
      if (animate && !reduce.matches) {
        grid.classList.remove('pgrid--anim'); void grid.offsetWidth; grid.classList.add('pgrid--anim');
      }
    }
    // keep the Projects section in view: if its heading scrolled above the viewport (or under the mobile top bar), bring it back
    function keepInView() {
      var sec = document.getElementById('projects') || grid;
      var bar = document.querySelector('.bar');
      var off = bar && getComputedStyle(bar).position === 'sticky' ? bar.offsetHeight : 0;
      if (sec.getBoundingClientRect().top < off) window.scrollTo({ top: window.scrollY + sec.getBoundingClientRect().top - off - 12, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
      var go = b.dataset.go, before = page;
      page = go === 'prev' ? page - 1 : go === 'next' ? page + 1 : +go;
      if (page === before) return;
      render(go === 'prev' || go === 'next' ? '[data-go="' + go + '"]' : '[data-go="' + page + '"]', true);
      keepInView();
    });
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        var f = p.dataset.filter;
        if (f === filter) return;
        filter = f; page = 0;
        render(null, true);
      });
    });
    // avatar badges sit above the card's stretched link: a click on a badge still opens the project
    grid.addEventListener('click', function (e) {
      var av = e.target.closest('.av'); if (!av) return;
      var a = av.closest('.pcard').querySelector('.pcard__link');
      if (a) a.click();
    });
    var q = new URLSearchParams(location.search);
    var qf = q.get('tag');
    if (qf && pills.some(function (p) { return p.dataset.filter === qf; })) filter = qf;
    var qp = q.get('p');
    page = qp ? Math.max(0, (parseInt(qp, 10) || 1) - 1) : 0;
    render();
  })();

  // Diagram lightbox (project pages): click/tap, Enter or Space on the diagram opens it in a modal <dialog>
  // with a blurred, dimmed backdrop. Works for inline SVG and <img> diagrams (the content is cloned, so
  // CSS animations inside inline SVGs and SVG <img>s keep playing). Esc, the close button or the backdrop closes it.
  (function () {
    var boxes = Array.prototype.slice.call(document.querySelectorAll('.diagram__box'));
    if (!boxes.length || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
    var coarse = window.matchMedia('(pointer: coarse)');
    var dlg = null, stage = null, opener = null, closing = false, spaceDown = false;

    function build() {
      dlg = document.createElement('dialog');
      dlg.className = 'lb';
      dlg.setAttribute('aria-label', 'Diagram, full screen');
      dlg.innerHTML = '<button type="button" class="lb__close" aria-label="Close diagram">' +
        '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>' +
        '<div class="lb__stage" tabindex="0" aria-label="Diagram, scroll to pan"></div>' +
        '<p class="lb__hint" aria-hidden="true"></p>';
      stage = dlg.querySelector('.lb__stage');
      document.body.appendChild(dlg);
      dlg.querySelector('.lb__close').addEventListener('click', close);
      // backdrop click: the dialog itself fills the viewport, so a click outside the stage and the button is the backdrop
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target === stage) close();
      });
      dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
      dlg.addEventListener('close', function () {
        document.documentElement.classList.remove('lb-open');
        stage.textContent = '';
        if (opener) { opener.focus({ preventScroll: true }); opener = null; }
      });
    }

    function cloneContent(box) {
      var src = box.querySelector('svg, img');
      if (!src) return null;
      var c = src.cloneNode(true);
      c.removeAttribute('fetchpriority');
      c.removeAttribute('loading');
      // inline SVG: give ids new names so title/desc/marker references stay unique on the page
      if (c.tagName.toLowerCase() === 'svg') {
        var ids = c.querySelectorAll('[id]');
        var map = {};
        Array.prototype.forEach.call(ids, function (el) { map[el.id] = el.id + '-lb'; el.id = el.id + '-lb'; });
        var all = [c].concat(Array.prototype.slice.call(c.querySelectorAll('*')));
        all.forEach(function (el) {
          Array.prototype.slice.call(el.attributes).forEach(function (a) {
            var v = a.value;
            if (v.indexOf('#') < 0 && v.indexOf('url(') < 0) return;
            Object.keys(map).forEach(function (id) {
              v = v.split('#' + id + ')').join('#' + map[id] + ')');
              if (v === '#' + id) v = '#' + map[id];
              v = v.split('#' + id + ' ').join('#' + map[id] + ' ');
            });
            if (v !== a.value) el.setAttribute(a.name, v);
          });
        });
        var lb = (c.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
        if (lb.length) c.setAttribute('aria-labelledby', lb.join(' '));
      } else {
        // use the largest available source for a sharp full-screen view
        if (c.getAttribute('srcset')) c.sizes = '100vw';
      }
      return c;
    }

    function open(box) {
      if (!dlg) build();
      if (dlg.open) return;
      var c = cloneContent(box);
      if (!c) return;
      opener = box;
      stage.textContent = '';
      var frame = document.createElement('div');
      frame.className = 'lb__frame' + (box.classList.contains('diagram__box--img') ? ' lb__frame--img' : '') + (box.classList.contains('diagram__box--svg') ? ' lb__frame--svg' : '');
      frame.appendChild(c);
      stage.appendChild(frame);
      dlg.setAttribute('aria-label', (box.getAttribute('aria-label') || 'Diagram') + ', full screen');
      dlg.querySelector('.lb__hint').textContent = coarse.matches ? 'Scroll or pinch to zoom · tap outside to close' : 'Esc or click outside to close';
      document.documentElement.classList.add('lb-open');
      dlg.showModal();
      dlg.classList.remove('lb--closing');
      requestAnimationFrame(function () { dlg.classList.add('lb--in'); });
      // move focus after the current key event finishes: if Space opened the dialog on keydown, focusing the
      // close button before keyup would make that keyup "click" the button and close the dialog again
      var cb = dlg.querySelector('.lb__close');
      setTimeout(function () { if (dlg.open) cb.focus({ preventScroll: true }); }, 0);
    }

    function close() {
      if (!dlg || !dlg.open || closing) return;
      closing = true;
      dlg.classList.remove('lb--in');
      dlg.classList.add('lb--closing');
      var t = null, h = null;
      var done = function () {
        if (t) clearTimeout(t);
        if (h) dlg.removeEventListener('transitionend', h);
        closing = false; dlg.classList.remove('lb--closing'); if (dlg.open) dlg.close();
      };
      if (reduce.matches) { done(); return; }
      t = setTimeout(done, 220);
      // only the dialog's own opacity fade ends the close; transitions of children (e.g. the close button) must not
      h = function (e) { if (e.target !== dlg || e.propertyName !== 'opacity') return; done(); };
      dlg.addEventListener('transitionend', h);
    }

    boxes.forEach(function (box) {
      box.classList.add('diagram__box--zoom');
      box.setAttribute('aria-haspopup', 'dialog');
      var label = box.getAttribute('aria-label') || 'Diagram';
      box.setAttribute('aria-label', label + ' (opens full screen)');
      box.addEventListener('click', function () {
        // don't open when the user was selecting text or scrolling the diagram sideways
        var sel = window.getSelection && String(window.getSelection());
        if (sel) return;
        open(box);
      });
      box.addEventListener('keydown', function (e) {
        if (e.target !== box) return;
        if (e.key === 'Enter') { e.preventDefault(); open(box); }
        // Space opens on keyup (like a button), so the matching keyup can't land on the close button
        else if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); spaceDown = true; }
      });
      box.addEventListener('keyup', function (e) {
        if (e.target !== box) return;
        if ((e.key === ' ' || e.key === 'Spacebar') && spaceDown) { e.preventDefault(); spaceDown = false; open(box); }
      });
      var hint = box.parentNode.querySelector('.diagram__hint');
      var zh = document.createElement('p');
      zh.className = 'diagram__zoom';
      zh.setAttribute('aria-hidden', 'true');
      zh.textContent = coarse.matches ? 'Tap to expand' : 'Click to expand';
      if (hint) {
        hint.parentNode.insertBefore(zh, hint.nextSibling);
        hint.classList.add('diagram__hint--swipe');
      } else box.parentNode.insertBefore(zh, box.nextSibling);
    });
  })();

  // (home page only)
  if (document.getElementById('ghc-grid')) {
  // GitHub contribution chart: tooltip on hover/focus, arrow-key navigation (roving tabindex).
  // Listeners are delegated from the grid so cells can be replaced by the live refresh below.
  var grid = document.getElementById('ghc-grid');
  var tip = document.getElementById('ghc-tip');
  var box = document.getElementById('ghc');
  if (!grid || !tip || !box) return;
  function cells() { return Array.prototype.slice.call(grid.children); }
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
  function cellOf(t) { var c = t && t.closest ? t.closest('i') : null; return c && grid.contains(c) ? c : null; }
  grid.addEventListener('mouseover', function (e) { var c = cellOf(e.target); if (c) show(c); });
  grid.addEventListener('mouseout', function (e) {
    var c = cellOf(e.target);
    if (c && !c.contains(e.relatedTarget) && document.activeElement !== c) hide(c);
  });
  grid.addEventListener('focusin', function (e) {
    var c = cellOf(e.target);
    if (!c) return;
    cells().forEach(function (o) { o.tabIndex = o === c ? 0 : -1; });
    show(c);
    c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  grid.addEventListener('focusout', function (e) { hide(cellOf(e.target)); });
  grid.addEventListener('keydown', function (e) {
    var list = cells();
    var i = list.indexOf(document.activeElement);
    if (i < 0) return;
    var n = { ArrowDown: i + 1, ArrowUp: i - 1, ArrowRight: i + 7, ArrowLeft: i - 7, Home: 0, End: list.length - 1 }[e.key];
    if (n === undefined) { if (e.key === 'Escape') hide(list[i]); return; }
    e.preventDefault();
    if (n >= 0 && n < list.length) list[n].focus();
  });
  var sc = document.getElementById('ghc-scroll');
  window.addEventListener('resize', function () { if (!tip.hidden) hide(); });
  if (sc) sc.addEventListener('scroll', function () { if (!tip.hidden) hide(); }, { passive: true });

  // Live refresh: after the page has loaded (and the browser is idle), fetch fresh contribution data.
  // The build-time snapshot in the HTML stays if the request fails, times out (3 s) or returns bad data.
  // Only text, colours and labels change in place, so there is no layout shift.
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function ord(n) { return n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'); }
  function label(date, n) {
    var p = date.split('-').map(Number);
    return (n === 0 ? 'No contributions' : n === 1 ? '1 contribution' : n + ' contributions') + ' on ' + FULL[p[1] - 1] + ' ' + ord(p[2]) + '.';
  }
  function render(data) {
    var list = data.contributions, weeks = [], cur = null;
    list.forEach(function (c) {
      var dow = new Date(c.date + 'T00:00:00Z').getUTCDay();
      if (!cur || dow === 0) { cur = []; weeks.push(cur); }
      cur.push(c);
    });
    if (weeks.length < 52 || weeks.length > 54) return false;
    var active = document.activeElement, focused = grid.contains(active) ? cells().indexOf(active) : -1;
    var frag = document.createDocumentFragment();
    weeks.forEach(function (w) {
      w.forEach(function (c) {
        var i = document.createElement('i');
        i.setAttribute('role', 'img');
        i.setAttribute('data-l', String(Math.max(0, Math.min(4, c.level | 0))));
        i.setAttribute('tabindex', '-1');
        i.setAttribute('aria-label', label(c.date, c.count));
        frag.appendChild(i);
      });
    });
    hide();
    grid.textContent = '';
    grid.appendChild(frag);
    var all = cells();
    var tab = focused >= 0 ? Math.min(focused, all.length - 1) : 0;
    all[tab].setAttribute('tabindex', '0');
    if (focused >= 0) all[tab].focus({ preventScroll: true });

    // month labels, same placement rules as scripts/build-contrib.mjs
    var months = box.querySelector('.ghc__months');
    if (months) {
      var labels = [];
      weeks.forEach(function (w, i) { for (var k = 0; k < w.length; k++) if (w[k].date.slice(-2) === '01') { labels.push([i, MONTHS[+w[k].date.split('-')[1] - 1]]); break; } });
      var m0 = MONTHS[+weeks[0][0].date.split('-')[1] - 1];
      if (!labels.length || labels[0][0] >= 3) labels.unshift([0, m0]);
      months.textContent = '';
      labels.forEach(function (l) {
        var sp = document.createElement('span');
        sp.className = 'ghc__m ghc__m' + (l[0] + 1);
        sp.textContent = l[1];
        months.appendChild(sp);
      });
      months.style.setProperty('--ghc-cols', weeks.length);
    }
    var total = document.getElementById('gh-total');
    var t = data.total && typeof data.total.lastYear === 'number' ? data.total.lastYear : null;
    if (total && t !== null) total.textContent = String(t);
    box.setAttribute('data-live', 'true');
    return true;
  }
  function refresh() {
    if (!window.fetch) return;
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 3000);
    fetch('https://github-contributions-api.jogruber.de/v4/EMAYAN08?y=last', { signal: ctrl ? ctrl.signal : undefined, credentials: 'omit', cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        clearTimeout(timer);
        if (!d || !Array.isArray(d.contributions) || d.contributions.length < 360 || d.contributions.length > 380) return;
        var ok = d.contributions.every(function (c) { return c && /^\d{4}-\d{2}-\d{2}$/.test(c.date) && typeof c.count === 'number' && typeof c.level === 'number'; });
        if (ok) render(d);
      })
      .catch(function () { clearTimeout(timer); /* keep the snapshot */ });
  }
  function idle() {
    if (window.requestIdleCallback) requestIdleCallback(refresh, { timeout: 3000 });
    else setTimeout(refresh, 1500);
  }
  if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle);
  }

})();
