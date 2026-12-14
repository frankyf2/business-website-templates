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
