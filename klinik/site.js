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

/* "Open now" line: reads the opening hours table. Uses Malaysia time. */
(function () {
  var rows = {}, names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  document.querySelectorAll('#hours-table tr').forEach(function (tr) {
    var t = tr.cells[1].textContent.match(/(\d+)(?::(\d+))?\s*(am|pm)/gi) || [];
    rows[tr.dataset.day] = { tr: tr, open: mins(t[0]), close: mins(t[1]), a: t[0], b: t[1] };
  });
  function mins(s) {
    var m = /(\d+)(?::(\d+))?\s*(am|pm)/i.exec(s || ''); if (!m) return null;
    return (m[1] % 12 + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + Number(m[2] || 0);
  }
  function draw() {
    var now = new Date(Date.now() + 8 * 3600e3), d = now.getUTCDay(), m = now.getUTCHours() * 60 + now.getUTCMinutes();
    var r = rows[d], text;
    Object.keys(rows).forEach(function (k) { rows[k].tr.classList.toggle('today', Number(k) === d); });
    if (r.open !== null && m >= r.open && m < r.close) text = 'Open now, until ' + r.b;
    else if (r.open !== null && m < r.open) text = 'Opens today at ' + r.a;
    else for (var i = 1; i < 8; i++) {
      var n = rows[(d + i) % 7];
      if (n.open !== null) { text = 'Opens ' + (i === 1 ? 'tomorrow' : names[(d + i) % 7]) + ' at ' + n.a; break; }
    }
    if (text) { document.getElementById('status').textContent = text; document.getElementById('status-day').textContent = 'Your family clinic, ' + names[d]; }
  }
  draw(); setInterval(draw, 60000);
})();
/* Services list: click, or use the arrow keys. */
(function () {
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function pick(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); pick(tabs[(to + tabs.length) % tabs.length], true);
    });
    document.getElementById('a-need').add(new Option(t.textContent));
  });
  pick(tabs[0]);
})();
/* Appointment form: opens WhatsApp with the message written. Nothing is stored. */
(function () {
  var f = document.getElementById('ask'), day = document.getElementById('a-day');
  day.min = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new Date(day.value + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    window.open(waLink('Hi ' + BUSINESS.name + ', I am ' + document.getElementById('a-name').value + '. I would like to come for: ' +
      document.getElementById('a-need').value + '. ' + d + ', ' + document.getElementById('a-part').value.toLowerCase() + '.'), '_blank', 'noopener');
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
