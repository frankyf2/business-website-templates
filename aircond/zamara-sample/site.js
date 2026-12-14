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
