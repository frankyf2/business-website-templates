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

/* Price calculator: reads every price from the table on the page. */
(function () {
  var job = document.getElementById('q-kerja'), hp = document.getElementById('q-hp');
  var unit = document.getElementById('q-unit'), total = document.getElementById('q-total');
  var send = document.getElementById('q-send'), table = document.getElementById('price-table');
  var rows = [].slice.call(table.tBodies[0].rows);
  rows.forEach(function (r, i) { job.add(new Option(r.cells[0].textContent, i)); });
  [].slice.call(table.tHead.rows[0].cells, 1).forEach(function (c, i) { hp.add(new Option(c.textContent, i + 1)); });
  function units() { return Math.min(20, Math.max(1, parseInt(unit.value, 10) || 1)); }
  function update() {
    var price = parseFloat(rows[job.value].cells[hp.value].textContent.replace(/[^\d.]/g, ''));
    var sum = 'RM ' + (price * units()).toLocaleString('en-MY');
    total.textContent = sum;
    send.href = waLink('Hai ' + BUSINESS.name + ', saya mahu tempah: ' + job.selectedOptions[0].text + ', ' +
      hp.selectedOptions[0].text + ', ' + units() + ' unit. Anggaran di laman web: ' + sum + '.');
    send.target = '_blank'; send.rel = 'noopener';
  }
  document.getElementById('quote').addEventListener('input', update);
  document.getElementById('quote').addEventListener('submit', function (e) { e.preventDefault(); });
  unit.addEventListener('change', function () { unit.value = units(); update(); });
  document.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { unit.value = units() + Number(b.dataset.step); unit.value = units(); update(); });
  });
  update();
})();
