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

  /* --- Formulare: Versand über Web3Forms (web3forms.com) -----------------
     Ohne JavaScript schickt das Formular normal ab (action im HTML).
     Mit JavaScript im Hintergrund, danach weiter auf danke.html. */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-form]'), function (form) {
    var knopf = form.querySelector('button[type="submit"]');
    var st = form.querySelector('[role="status"]');
    var knopfText = knopf ? knopf.firstChild.textContent : '';

    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) { return; }
      e.preventDefault();
      if (knopf) { knopf.disabled = true; knopf.firstChild.textContent = 'Wird gesendet … '; }

      var abbruch = window.AbortController ? new AbortController() : null;
      var uhr = setTimeout(function () { if (abbruch) { abbruch.abort(); } }, 15000);

      fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form),
        signal: abbruch ? abbruch.signal : undefined
      }).then(function (r) { return r.json(); }).then(function (antwort) {
        if (!antwort.success) { throw new Error(antwort.message || 'Fehler'); }
        window.location.href = 'danke.html';
      }).catch(function () {
        if (knopf) { knopf.disabled = false; knopf.firstChild.textContent = knopfText; }
        if (st) {
          st.hidden = false;
          st.textContent = 'Das Senden hat gerade nicht geklappt. Bitte versuch es noch einmal, ' +
            'schreib an joanna@lizardo-trageberatung.com oder ruf an: 0157 30666158.';
        }
      }).then(function () { clearTimeout(uhr); });
    });
  });
})();
