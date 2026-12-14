/* Booking form: turns the answers into a WhatsApp message to Ashraff's number. */
(function () {
  var form = document.getElementById('quote'), unit = document.getElementById('q-unit');
  function units() { return Math.min(99, Math.max(1, parseInt(unit.value, 10) || 1)); }
  unit.addEventListener('change', function () { unit.value = units(); });
  document.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { unit.value = units() + Number(b.dataset.step); unit.value = units(); });
  });
  window.bookingLink = function () {
    var area = document.getElementById('q-kawasan').value.trim();
    var text = 'Salam Zamara, saya mahu minta harga.\nKerja: ' + document.getElementById('q-kerja').value +
      '\nBilangan unit: ' + units() + (area ? '\nKawasan: ' + area : '');
    return 'https://wa.me/60139399213?text=' + encodeURIComponent(text);
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    window.open(bookingLink(), '_blank', 'noopener');
  });
})();
/* Computers: when scrolling stops between two sections, slide on to the next one. */
(function () {
  var wide = matchMedia('(min-width: 821px) and (min-height: 540px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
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
