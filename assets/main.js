// Мобильное меню
(function () {
  var header = document.querySelector('.header');
  var burger = document.querySelector('.burger');
  if (!header || !burger) return;
  burger.addEventListener('click', function () {
    var open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  header.querySelectorAll('.nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      header.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
})();

// Попап «Оставить заявку на подключение»
(function () {
  var modal = document.getElementById('apply');
  if (!modal) return;
  var form = modal.querySelector('.modal__form');
  var done = modal.querySelector('.modal__done');
  var error = modal.querySelector('.modal__error');
  var lastFocus = null;

  function open(e) {
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    form.hidden = false; done.hidden = true; error.hidden = true;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    setTimeout(function () { modal.querySelector('input').focus(); }, 30);
  }
  function close() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('[data-modal-open="apply"]').forEach(function (b) { b.addEventListener('click', open); });
  modal.querySelectorAll('[data-modal-close]').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  if (location.hash === '#apply') open();

  // Простая маска телефона: +7 (XXX) XXX-XX-XX
  var phone = modal.querySelector('input[type="tel"]');
  phone.addEventListener('input', function () {
    var d = phone.value.replace(/\D/g, '');
    if (d.charAt(0) === '8') d = '7' + d.slice(1);
    if (d && d.charAt(0) !== '7') d = '7' + d;
    d = d.slice(0, 11);
    var r = d ? '+7' : '';
    if (d.length > 1) r += ' (' + d.slice(1, 4);
    if (d.length >= 4) r += ') ' + d.slice(4, 7);
    if (d.length >= 7) r += '-' + d.slice(7, 9);
    if (d.length >= 9) r += '-' + d.slice(9, 11);
    phone.value = r;
  });

  form.querySelectorAll('input').forEach(function (i) {
    i.addEventListener('input', function () { i.classList.remove('is-invalid'); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('input[type="text"], input[type="tel"]').forEach(function (i) {
      var bad = !i.value.trim() || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 11);
      i.classList.toggle('is-invalid', bad);
      if (bad) ok = false;
    });
    if (!form.querySelector('input[name="consent"]').checked) ok = false;
    error.hidden = ok;
    if (!ok) return;

    // TODO: отправка заявки. Подставьте адрес обработчика (CRM, почта, бот):
    // fetch('URL_ОБРАБОТЧИКА', { method: 'POST', body: new FormData(form) })
    form.reset();
    form.hidden = true; done.hidden = false;
  });
})();


// Простые окна (например, «Документы проекта»)
(function () {
  document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
    var id = btn.getAttribute('data-modal-open');
    if (id === 'apply') return;
    var m = document.getElementById(id);
    if (!m) return;
    var last = null;
    function close() { m.hidden = true; document.body.classList.remove('modal-open'); if (last) last.focus(); }
    btn.addEventListener('click', function (e) {
      e.preventDefault(); last = document.activeElement;
      m.hidden = false; document.body.classList.add('modal-open');
      var c = m.querySelector('.modal__close'); if (c) c.focus();
    });
    m.querySelectorAll('[data-modal-close]').forEach(function (b) { b.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
  });
})();

// Переход на другую страницу сайта всегда открывает ее с начала
(function () {
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  function toTop() {
    if (location.hash) return;
    window.scrollTo(0, 0);
    try { document.documentElement.scrollIntoView({ block: 'start' }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', toTop); else toTop();
  window.addEventListener('pageshow', toTop);
})();
