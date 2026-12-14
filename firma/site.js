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

/* Filing year: the filter buttons and the "next filing date" box both read the list on the page. */
(function () {
  var items = [].slice.call(document.querySelectorAll('#year li[data-date]'));
  var buttons = [].slice.call(document.querySelectorAll('.who button'));
  var names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function show(who) {
    var today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(5, 10); // Malaysia time
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.who === who); });
    var on = items.filter(function (li) {
      var yes = who === 'all' || li.dataset.who === who;
      li.hidden = !yes;
      return yes;
    });
    document.querySelectorAll('.month').forEach(function (m) { m.classList.toggle('empty', !m.querySelector('li:not([hidden])')); });
    var later = on.filter(function (li) { return li.dataset.date >= today; });
    var next = later[0] || on[0];
    if (!next) return;
    var p = next.dataset.date.split('-'), date = Number(p[1]) + ' ' + names[p[0] - 1];
    var form = next.querySelector('.form').textContent, about = next.querySelector('.about').textContent;
    document.getElementById('next-date').textContent = date;
    document.getElementById('next-what').textContent = form + ': ' + about.charAt(0).toLowerCase() + about.slice(1);
    document.getElementById('next-ask').href = waLink('Hi ' + BUSINESS.name + ', I need help with ' + form + ', due ' + date + '.');
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.who); }); });
  show('all');
})();
/* Contact form: opens WhatsApp or your email app with the message written. Nothing is stored. */
(function () {
  function v(id) { return document.getElementById(id).value; }
  document.getElementById('ask').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = 'Hi ' + BUSINESS.name + ', I am ' + v('c-name') + ' (' + v('c-type') + '). ' + v('c-need');
    if (e.submitter && e.submitter.value === 'mail') {
      location.href = 'mailto:' + BUSINESS.email + '?subject=' + encodeURIComponent('New enquiry from ' + v('c-name')) + '&body=' + encodeURIComponent(msg);
    } else {
      window.open(waLink(msg), '_blank', 'noopener');
    }
  });
})();
