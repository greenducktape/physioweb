/*!
 * Joanna Lizardo – Trageberatung Stuttgart
 * Abhängigkeitsfrei. Navigation, Foto, Formularversand.
 */
(function () {
  'use strict';

  /* --- Mobile Navigation ------------------------------------------------ */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('hauptnavigation');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      toggle.querySelector('.nav-toggle__label').textContent = open ? 'Schließen' : 'Menü';
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { setOpen(false); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1100) { setOpen(false); } });
  }

  /* --- Foto einblenden, sobald die Datei vorhanden ist -------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-photo]'), function (img) {
    var zeigen = function () {
      var box = img.parentNode;
      if (box) { box.className += ' is-loaded'; }
    };
    if (img.complete && img.naturalWidth > 0) { zeigen(); }
    else { img.addEventListener('load', zeigen); }
  });

  /* --- Jahreszahl -------------------------------------------------------- */
  var year = document.querySelector('[data-current-year]');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  /* --- Formulare: Versand über FormSubmit (formsubmit.co) -----------------
     Die Formulare schicken direkt an FormSubmit (action-Attribut im HTML),
     das leitet als E-Mail an Joanna weiter und führt danach auf danke.html. */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-form]'), function (form) {
    form.addEventListener('submit', function () {
      var knopf = form.querySelector('button[type="submit"]');
      if (knopf) { knopf.disabled = true; knopf.firstChild.textContent = 'Wird gesendet … '; }
    });
  });
})();
