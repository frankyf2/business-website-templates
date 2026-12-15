/* Price tabs: switch between wall units and ceiling units. */
(function () {
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function pick(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  window.showPrices = function (unit) { pick(document.getElementById('tab-' + unit)); };
})();

/* Price calculator: reads every price from the two tables on the page. */
(function () {
  var job = document.getElementById('q-kerja'), type = document.getElementById('q-jenis'), hp = document.getElementById('q-hp');
  var unit = document.getElementById('q-unit'), total = document.getElementById('q-total'), send = document.getElementById('q-send');
  function table() { return document.querySelector('table[data-unit="' + type.value + '"]'); }
  [].forEach.call(table().tBodies[0].rows, function (r, i) { job.add(new Option(r.cells[0].textContent, i)); });
  function sizes() {
    var keep = hp.selectedOptions[0] && hp.selectedOptions[0].text;
    hp.length = 0;
    [].slice.call(table().tHead.rows[0].cells, 1).forEach(function (c, i) { hp.add(new Option(c.textContent, i + 1, false, c.textContent === keep)); });
  }
  function units() { return Math.min(20, Math.max(1, parseInt(unit.value, 10) || 1)); }
  function update() {
    var price = parseFloat(table().tBodies[0].rows[job.value].cells[hp.value].textContent.replace(/[^\d.]/g, ''));
    var sum = 'RM ' + (price * units()).toLocaleString('en-MY');
    total.textContent = sum;
    send.href = 'https://wa.me/60166669051?text=' + encodeURIComponent('Salam Boss Aircond, saya mahu tempah: ' + job.selectedOptions[0].text +
      ', unit ' + type.selectedOptions[0].text.toLowerCase() + ' ' + hp.selectedOptions[0].text + ', ' + units() + ' unit. Anggaran di laman web: ' + sum + '.');
  }
  type.addEventListener('change', function () { sizes(); update(); showPrices(type.value); });
  document.getElementById('quote').addEventListener('input', update);
  document.getElementById('quote').addEventListener('submit', function (e) { e.preventDefault(); });
  unit.addEventListener('change', function () { unit.value = units(); update(); });
  document.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { unit.value = units() + Number(b.dataset.step); unit.value = units(); update(); });
  });
  sizes(); update();
})();
/* Computers: when scrolling stops between two sections, slide on to the next one. */
(function () {
  var wide = matchMedia('(min-width: 1021px) and (min-height: 540px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement, down = true, last = scrollY, armed = false, timer;
  function arm() { armed = true; }
  function tops() { // where each section starts; the sections are marked in style.css with scroll-snap-align
    var head = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    var list = [].filter.call(document.querySelectorAll('main section, main > *, footer, .first'), function (e) { return getComputedStyle(e).scrollSnapAlign !== 'none'; })
      .map(function (e) { return Math.round(e.getBoundingClientRect().top + scrollY - head); }).sort(function (a, b) { return a - b; });
    if (list[0] > innerHeight / 2) list.unshift(0); else list[0] = 0;   // the top of the page counts as the first
    return { list: list, view: innerHeight - head };
  }
  function settle() {
    if (!armed || !wide.matches || document.querySelector('dialog[open]')) return;
    armed = false;
    var t = tops(), y = scrollY, end = root.scrollHeight - innerHeight;
    if (y >= end - 2) return;
    for (var i = 0; i < t.list.length; i++) {
      var d = t.list[i] - y;
      if (Math.abs(d) <= 2) return;                                  // already in place
      if (d > 0 && d < t.view) {                                     // two sections are showing
        var to = down ? t.list[i] : Math.max(t.list[i - 1] || 0, t.list[i] - t.view);
        scrollTo({ top: Math.min(to, end), behavior: still.matches ? 'auto' : 'smooth' });
        return;
      }
    }
  }
  function soon() { clearTimeout(timer); timer = setTimeout(settle, 120); }
  addEventListener('wheel', function (e) { if (!e.ctrlKey && e.deltaY) arm(); }, { passive: true });
  addEventListener('touchstart', arm, { passive: true });
  addEventListener('mousedown', function (e) { if (e.target === root) arm(); });   // dragging the scroll bar
  addEventListener('keydown', function (e) { if (/^(Arrow(Up|Down)|Page(Up|Down)| )$/.test(e.key)) arm(); });
  addEventListener('scroll', function () {
    if (scrollY !== last) { down = scrollY > last; last = scrollY; }
    if ('onscrollend' in window) clearTimeout(timer); else soon();
  }, { passive: true });
  addEventListener('scrollend', soon);
})();
