// DREAM site behaviour: header, menus, architecture tabs, publication filter
(function () {
  var head = document.querySelector('.site-head');
  var hasHero = document.body.classList.contains('has-hero');
  function onScroll() { if (hasHero) head.classList.toggle('solid', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // mobile menu
  var mb = document.querySelector('.menu-btn'), nw = document.getElementById('nav-wrap');
  if (mb) mb.addEventListener('click', function () {
    var open = mb.getAttribute('aria-expanded') !== 'true';
    mb.setAttribute('aria-expanded', String(open)); nw.classList.toggle('open', open);
    head.classList.toggle('menu-open', open); mb.textContent = open ? 'Close' : 'Menu';
    if (open) head.classList.add('solid'); else onScroll();
  });

  // dropdowns
  var drops = document.querySelectorAll('.nav > li > button');
  function closeAll(except) { drops.forEach(function (b) { if (b !== except) { b.setAttribute('aria-expanded', 'false'); b.parentElement.classList.remove('open'); } }); }
  drops.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = b.getAttribute('aria-expanded') !== 'true';
      closeAll(b); b.setAttribute('aria-expanded', String(open)); b.parentElement.classList.toggle('open', open);
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav')) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  nw && nw.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { if (nw.classList.contains('open')) mb.click(); closeAll(); }); });

  // architecture tabs
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role=tab]'));
    var fig = list.closest('.section, section').querySelector('.arch-diagram');
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (fig) {
        var k = t.id.replace('tab-', '');
        fig.querySelectorAll('.layer').forEach(function (g) { g.style.opacity = g.dataset.layer === k ? '1' : '.38'; });
      }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % tabs.length;
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        if (j !== null) { e.preventDefault(); tabs[j].focus(); select(tabs[j]); }
      });
    });
    if (fig) fig.querySelectorAll('.layer').forEach(function (g) {
      g.style.cursor = 'pointer'; g.style.transition = 'opacity .25s';
      g.addEventListener('click', function () { var t = document.getElementById('tab-' + g.dataset.layer); if (t) select(t); });
    });
    select(tabs[0]);
  });

  // publications filter
  var count = document.getElementById('pub-count');
  if (count) {
    var list = document.querySelectorAll('.pub[data-year]');
    var st = { year: 'all', axis: 'all', q: '' };
    var p = new URLSearchParams(location.search);
    if (p.get('axis')) st.axis = p.get('axis'); if (p.get('year')) st.year = p.get('year');
    function sync() {
      document.querySelectorAll('.chip[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(st[b.dataset.filter] === b.dataset.value)); });
      var n = 0;
      list.forEach(function (li) {
        var ok = (st.year === 'all' || li.dataset.year === st.year) && (st.axis === 'all' || li.dataset.axis === st.axis) && (!st.q || li.textContent.toLowerCase().indexOf(st.q) !== -1);
        li.hidden = !ok; if (ok) n++;
      });
      ['j', 'c'].forEach(function (k) { var ul = document.getElementById('list-' + k), h = document.getElementById('h-' + k); var any = ul.querySelector('.pub:not([hidden])'); ul.hidden = !any; h.hidden = !any; });
      count.textContent = n === list.length ? 'Showing all ' + n + ' publications' : n === 0 ? 'No publication matches these filters. Clear a filter or change the search.' : 'Showing ' + n + ' of ' + list.length + ' publications';
    }
    document.querySelectorAll('.chip[data-filter]').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.filter] = b.dataset.value; sync(); }); });
    var q = document.getElementById('pub-q'); q.addEventListener('input', function () { st.q = q.value.trim().toLowerCase(); sync(); });
    sync();
  }
})();
