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

/* Order slip: reads dish names and prices from the menu on the page. */
(function () {
  var slip = document.getElementById('slip'), list = document.getElementById('slip-items');
  var send = document.getElementById('slip-send'), say = document.getElementById('say');
  var dishes = [].map.call(document.querySelectorAll('#menu li'), function (li) {
    var d = { name: li.querySelector('h3').textContent, price: parseFloat(li.querySelector('.price').textContent.replace(/[^\d.]/g, '')), n: 0, btn: li.querySelector('button') };
    d.btn.addEventListener('click', function () { d.n++; draw(); say.textContent = d.name + ', ' + d.n + ' dalam pesanan'; });
    return d;
  });
  function rm(v) { return 'RM ' + v.toFixed(2); }
  function draw() {
    var picked = dishes.filter(function (d) { return d.n; });
    var count = picked.reduce(function (a, d) { return a + d.n; }, 0);
    var sum = picked.reduce(function (a, d) { return a + d.n * d.price; }, 0);
    slip.hidden = !count;
    document.getElementById('slip-count').textContent = count + ' item,';
    document.getElementById('slip-total').textContent = rm(sum);
    list.textContent = '';
    dishes.forEach(function (d) {
      d.btn.textContent = d.n || '+';
      d.btn.classList.toggle('has', d.n > 0);
      d.btn.setAttribute('aria-label', 'Tambah ' + d.name + (d.n ? ', ada ' + d.n : ''));
    });
    picked.forEach(function (d) {
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'), x = document.createElement('button');
      a.textContent = d.n + ' x ' + d.name; b.textContent = rm(d.n * d.price);
      x.type = 'button'; x.textContent = '\u2212'; x.setAttribute('aria-label', 'Kurangkan ' + d.name);
      x.addEventListener('click', function () {
        d.n--; draw();
        var next = list.querySelector('button'); (next || d.btn).focus();
      });
      li.append(a, b, x); list.append(li);
    });
    send.href = waLink('Hai ' + BUSINESS.name + ', saya mahu pesan:\n' + picked.map(function (d) { return d.n + ' x ' + d.name; }).join('\n') + '\nJumlah: ' + rm(sum));
    send.target = '_blank'; send.rel = 'noopener';
  }
})();
/* Marks the section you are looking at in the side menu. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var links = {};
  document.querySelectorAll('.side nav a').forEach(function (a) { links[a.hash.slice(1)] = a; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
      links[e.target.id].setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  Object.keys(links).forEach(function (id) { io.observe(document.getElementById(id)); });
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
