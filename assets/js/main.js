/*!
 * Joanna Lizardo – Trageberatung Stuttgart
 * Abhängigkeitsfrei. Navigation, Foto, Formularversand.
 */
(function () {
  'use strict';

  /* =====================================================================
     EINSTELLUNGEN
     Formulare werden über FormSubmit (formsubmit.co) an diese Adresse
     weitergeleitet. Beim allerersten Absenden schickt FormSubmit eine
     Aktivierungs-Mail an die Adresse – einmal bestätigen, fertig.
     ===================================================================== */
  var EMPFAENGER = 'joanna@lizardo-trageberatung.com';
  var ENDPUNKT = 'https://formsubmit.co/ajax/' + EMPFAENGER;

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

  /* --- Formulare: Termin und Kontakt ------------------------------------- */
  var BESCHRIFTUNG = {
    leistung: 'Leistung', wunschtermin: 'Wunschtermin', strasse: 'Straße',
    plz: 'PLZ', ort: 'Ort', name: 'Name', email: 'E-Mail', telefon: 'Telefon',
    anliegen: 'Anliegen', alter: 'Alter des Kindes / SSW', nachricht: 'Nachricht'
  };

  Array.prototype.forEach.call(document.querySelectorAll('form[data-form]'), function (form) {
    var st = form.querySelector('[role="status"]');
    var knopf = form.querySelector('button[type="submit"]');
    var melde = function (text) { if (st) { st.hidden = false; st.textContent = text; } };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.elements.website && form.elements.website.value) { return; } /* Spam-Falle */

      var val = function (n) {
        var f = form.elements[n];
        return f && f.value ? f.value.trim() : '';
      };
      var betreff = (form.getAttribute('data-subject') || 'Anfrage') + ' – ' + (val('name') || 'Website');
      var daten = { _subject: betreff, _template: 'table', _captcha: 'false' };
      Object.keys(BESCHRIFTUNG).forEach(function (n) {
        if (form.elements[n]) { daten[BESCHRIFTUNG[n]] = val(n) || '–'; }
      });
      if (val('email')) { daten._replyto = val('email'); }

      knopf.disabled = true;
      melde('Wird gesendet …');

      /* Rückfall: fertige E-Mail im eigenen Mailprogramm öffnen */
      var mailtoLink = 'mailto:' + EMPFAENGER + '?subject=' + encodeURIComponent(betreff) +
        '&body=' + encodeURIComponent(Object.keys(BESCHRIFTUNG).filter(function (n) {
          return form.elements[n];
        }).map(function (n) { return BESCHRIFTUNG[n] + ': ' + (val(n) || '–'); }).join('\n'));

      var abbruch = window.AbortController ? new AbortController() : null;
      var uhr = setTimeout(function () { if (abbruch) { abbruch.abort(); } }, 12000);

      fetch(ENDPUNKT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(daten),
        signal: abbruch ? abbruch.signal : undefined
      }).then(function (r) { return r.json(); }).then(function (antwort) {
        if (String(antwort.success) !== 'true') { throw new Error(antwort.message || 'Fehler'); }
        form.reset();
        melde('Danke! Deine Anfrage ist angekommen. Ich melde mich innerhalb von zwei Werktagen.');
      }).catch(function (err) {
        var grund = err && err.name === 'AbortError' ? 'Zeitüberschreitung' : (err && err.message) || 'unbekannt';
        if (window.console) { console.warn('Formular-Versand fehlgeschlagen:', grund); }
        if (st) {
          st.hidden = false;
          st.innerHTML = '';
          st.appendChild(document.createTextNode('Das Senden hat gerade nicht geklappt. '));
          var a = document.createElement('a');
          a.href = mailtoLink;
          a.textContent = 'Anfrage per E-Mail senden';
          st.appendChild(a);
          st.appendChild(document.createTextNode(' (deine Angaben sind schon eingetragen) oder ruf an: 0157 30666158.'));
          var info = document.createElement('small');
          info.style.display = 'block';
          info.style.marginTop = '8px';
          info.style.opacity = '0.6';
          info.textContent = 'Technischer Hinweis: ' + grund;
          st.appendChild(info);
        }
      }).then(function () { clearTimeout(uhr); knopf.disabled = false; });
    });
  });
})();
