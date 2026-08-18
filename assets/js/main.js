/*!
 * Joanna Lizardo – Trageberatung Stuttgart
 * Abhängigkeitsfrei. Navigation, Terminwahl, Formularversand.
 * Bewegung bewusst sparsam: keine Scroll-Effekte, nur Zustandswechsel.
 */
(function () {
  'use strict';

  /* =====================================================================
     EINSTELLUNGEN – hier können Zeiten ohne Programmierkenntnisse
     angepasst werden. 0 = Sonntag, 1 = Montag … 6 = Samstag.
     ===================================================================== */
  var TERMINE = {
    zeiten: {
      1: ['09:00', '11:00', '14:00', '16:00'],
      2: ['09:00', '11:00', '14:00', '16:00'],
      3: ['09:00', '11:00', '14:00', '16:00'],
      4: ['09:00', '11:00', '14:00', '16:00'],
      5: ['09:00', '11:00', '14:00'],
      6: ['10:00', '12:00']
    },
    vorlaufTage: 2,      // frühester wählbarer Termin ab heute
    horizontTage: 84,    // wie weit im Voraus gewählt werden kann
    empfaenger: 'hallo@joanna-lizardo.de'
  };

  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli',
                'August', 'September', 'Oktober', 'November', 'Dezember'];
  var WOCHENTAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag',
                    'Freitag', 'Samstag'];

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
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setOpen(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) { setOpen(false); }
    });
  }

  /* --- Jahreszahl in der Fußzeile --------------------------------------- */
  var year = document.querySelector('[data-current-year]');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  /* --- Hilfsfunktionen --------------------------------------------------- */
  function tagesStart(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function iso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function langesDatum(d) {
    return WOCHENTAGE[d.getDay()] + ', ' + d.getDate() + '. ' + MONATE[d.getMonth()] + ' ' + d.getFullYear();
  }

  /* --- Terminkalender ---------------------------------------------------- */
  var cal = document.getElementById('kalender');

  if (cal) {
    var heute = tagesStart(new Date());
    var frueheste = new Date(heute); frueheste.setDate(frueheste.getDate() + TERMINE.vorlaufTage);
    var spaeteste = new Date(heute); spaeteste.setDate(spaeteste.getDate() + TERMINE.horizontTage);

    var ansicht = new Date(frueheste.getFullYear(), frueheste.getMonth(), 1);
    var gewaehltesDatum = null;
    var gewaehlteZeit = null;

    var elMonat = cal.querySelector('.cal__month');
    var elGrid = cal.querySelector('.cal__grid');
    var elPrev = cal.querySelector('[data-cal-prev]');
    var elNext = cal.querySelector('[data-cal-next]');
    var elSlots = document.getElementById('zeitfenster');
    var elSlotsHint = document.getElementById('zeitfenster-hinweis');
    var elSummary = document.getElementById('termin-zusammenfassung');
    var elFeldDatum = document.getElementById('f-termin-datum');
    var elFeldZeit = document.getElementById('f-termin-zeit');

    function waehlbar(d) {
      if (d < frueheste || d > spaeteste) { return false; }
      return !!TERMINE.zeiten[d.getDay()];
    }

    function zeigeSlots() {
      elSlots.innerHTML = '';
      if (!gewaehltesDatum) {
        elSlotsHint.textContent = 'Bitte zuerst einen Tag im Kalender auswählen.';
        elSlotsHint.hidden = false;
        return;
      }
      var zeiten = TERMINE.zeiten[gewaehltesDatum.getDay()] || [];
      elSlotsHint.hidden = zeiten.length > 0;
      if (!zeiten.length) {
        elSlotsHint.textContent = 'An diesem Tag biete ich keine Termine an.';
        elSlotsHint.hidden = false;
        return;
      }
      zeiten.forEach(function (z) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'slot';
        b.textContent = z + ' Uhr';
        b.setAttribute('aria-pressed', String(gewaehlteZeit === z));
        b.addEventListener('click', function () {
          gewaehlteZeit = z;
          zeigeSlots();
          aktualisiere();
        });
        li.appendChild(b);
        elSlots.appendChild(li);
      });
    }

    function aktualisiere() {
      if (gewaehltesDatum && gewaehlteZeit) {
        elSummary.innerHTML = 'Gewählter Wunschtermin: <strong>' + langesDatum(gewaehltesDatum) +
          ', ' + gewaehlteZeit + ' Uhr</strong>';
        elFeldDatum.value = iso(gewaehltesDatum);
        elFeldZeit.value = gewaehlteZeit;
      } else if (gewaehltesDatum) {
        elSummary.innerHTML = 'Gewählter Tag: <strong>' + langesDatum(gewaehltesDatum) +
          '</strong> – bitte noch eine Uhrzeit wählen.';
        elFeldDatum.value = iso(gewaehltesDatum);
        elFeldZeit.value = '';
      } else {
        elSummary.textContent = 'Noch kein Termin gewählt.';
        elFeldDatum.value = '';
        elFeldZeit.value = '';
      }
    }

    function zeichne() {
      elMonat.textContent = MONATE[ansicht.getMonth()] + ' ' + ansicht.getFullYear();
      elGrid.innerHTML = '';

      var ersterTag = new Date(ansicht.getFullYear(), ansicht.getMonth(), 1);
      var offset = (ersterTag.getDay() + 6) % 7; // Woche beginnt Montag
      var tageImMonat = new Date(ansicht.getFullYear(), ansicht.getMonth() + 1, 0).getDate();

      for (var i = 0; i < offset; i++) {
        elGrid.appendChild(document.createElement('span'));
      }
      for (var t = 1; t <= tageImMonat; t++) {
        var d = new Date(ansicht.getFullYear(), ansicht.getMonth(), t);
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'cal__day' + (d.getTime() === heute.getTime() ? ' cal__day--today' : '');
        b.textContent = String(t);
        b.setAttribute('aria-label', langesDatum(d));
        if (!waehlbar(d)) {
          b.disabled = true;
        } else {
          b.setAttribute('aria-pressed',
            String(!!gewaehltesDatum && gewaehltesDatum.getTime() === d.getTime()));
          (function (tag) {
            b.addEventListener('click', function () {
              gewaehltesDatum = tag;
              gewaehlteZeit = null;
              zeichne();
              zeigeSlots();
              aktualisiere();
            });
          })(d);
        }
        elGrid.appendChild(b);
      }

      var vorherLetzter = new Date(ansicht.getFullYear(), ansicht.getMonth(), 0);
      var naechsterErster = new Date(ansicht.getFullYear(), ansicht.getMonth() + 1, 1);
      elPrev.disabled = vorherLetzter < frueheste;
      elNext.disabled = naechsterErster > spaeteste;
    }

    elPrev.addEventListener('click', function () {
      ansicht = new Date(ansicht.getFullYear(), ansicht.getMonth() - 1, 1);
      zeichne();
    });
    elNext.addEventListener('click', function () {
      ansicht = new Date(ansicht.getFullYear(), ansicht.getMonth() + 1, 1);
      zeichne();
    });

    zeichne();
    zeigeSlots();
    aktualisiere();
  }

  /* --- Formularversand ---------------------------------------------------
     Ohne Backend wird die fertige Nachricht im E-Mail-Programm geöffnet.
     Mit Formulardienst: data-mailto entfernen, action/method setzen.
     ---------------------------------------------------------------------- */
  var formulare = document.querySelectorAll('form[data-mailto]');

  Array.prototype.forEach.call(formulare, function (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) { return; }
      e.preventDefault();

      var val = function (name) {
        var f = form.elements[name];
        return f && f.value ? f.value.trim() : '';
      };

      var zeilen = [
        'Name: ' + val('name'),
        'E-Mail: ' + val('email'),
        'Telefon: ' + (val('telefon') || '–'),
        'Leistung: ' + val('anliegen'),
        'Wunschtermin: ' + ((val('terminDatum') || '–') + ' ' + val('terminZeit')).trim(),
        'Alter des Kindes / SSW: ' + (val('alter') || '–'),
        'Beratungsort: ' + (val('ort') || '–'),
        '',
        'Nachricht:',
        val('nachricht') || '–'
      ];

      var betreff = form.getAttribute('data-subject') || 'Anfrage Trageberatung';
      window.location.href = 'mailto:' + TERMINE.empfaenger +
        '?subject=' + encodeURIComponent(betreff + ' – ' + (val('name') || 'Website')) +
        '&body=' + encodeURIComponent(zeilen.join('\n'));

      var status = form.querySelector('[role="status"]');
      if (status) {
        status.hidden = false;
        status.textContent = 'Dein E-Mail-Programm wurde mit der fertigen Anfrage geöffnet. ' +
          'Bitte noch auf „Senden“ klicken. Du bekommst innerhalb von zwei Werktagen eine Bestätigung.';
      }
    });
  });
})();
