/* Puts the details from details.js into the page. You should not need to edit this part. */
(function () {
  var B = BUSINESS;
  var PLACEHOLDER = document.querySelector('meta[name="placeholder-name"]');
  document.querySelectorAll('[data-fill]').forEach(function (el) {
    var v = B[el.getAttribute('data-fill')];
    if (v) el.textContent = v;
  });
  if (PLACEHOLDER) document.title = document.title.replace(PLACEHOLDER.content, B.name);
  var number = (B.whatsapp || '').replace(/\D/g, '');
  var phone = (B.phone || '').replace(/[^\d+]/g, '');
  // No number yet? WhatsApp still opens and lets you pick a chat, so the demo works.
  window.waLink = function (message) {
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  };
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa').replace('{name}', B.name));
    a.target = '_blank'; a.rel = 'noopener';
  });
  document.querySelectorAll('[data-tel]').forEach(function (a) {
    if (/^\+?\d{9,}$/.test(phone)) a.href = 'tel:' + phone;
  });
  document.querySelectorAll('[data-mail]').forEach(function (a) { a.href = 'mailto:' + B.email; });
  document.querySelectorAll('[data-map]').forEach(function (a) {
    a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(B.address);
    a.target = '_blank'; a.rel = 'noopener';
  });
})();

/* Full-screen menu */
(function () {
  var d = document.getElementById('menu');
  document.getElementById('menu-open').addEventListener('click', function () { d.showModal(); });
  document.getElementById('menu-close').addEventListener('click', function () { d.close(); });
  d.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { d.close(); }); });
})();
/* Price list: pointing at a row changes the photo. The booking form copies the same list. */
(function () {
  var photo = document.getElementById('list-photo'), what = document.getElementById('b-what');
  document.querySelectorAll('#price-list li').forEach(function (li) {
    li.addEventListener('pointerenter', function () { photo.src = li.dataset.photo; photo.alt = ''; });
    what.add(new Option(li.querySelector('.what').textContent.toLowerCase()));
  });
})();
/* Gallery arrows */
(function () {
  var row = document.getElementById('strip');
  document.querySelectorAll('[data-move]').forEach(function (b) {
    b.addEventListener('click', function () {
      var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      row.scrollBy({ left: b.dataset.move * row.clientWidth * 0.7, behavior: still ? 'auto' : 'smooth' });
    });
  });
})();
/* Booking sentence: opens WhatsApp with the message written. Nothing is stored. */
(function () {
  var day = document.getElementById('b-day'), room = document.getElementById('b-room');
  var now = new Date(Date.now() + 8 * 3600e3); // Malaysia time
  day.min = now.toISOString().slice(0, 10);
  day.value = new Date(now.getTime() + 864e5).toISOString().slice(0, 10);
  document.getElementById('book-room').addEventListener('click', function () { room.checked = true; });
  document.getElementById('book').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new Date(day.value + 'T00:00').toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long' });
    window.open(waLink('Hai ' + BUSINESS.name + ', saya mahu ' + document.getElementById('b-what').value + ' pada ' + d + ', waktu ' +
      document.getElementById('b-time').value + '.' + (room.checked ? ' Saya perlukan bilik tertutup.' : '')), '_blank', 'noopener');
  });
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
