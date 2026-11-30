/*!
 * Joanna Lizardo – Trageberatung Stuttgart
 * Abhängigkeitsfrei. Navigation, Terminstrecke, Formularversand.
 */
(function () {
  'use strict';

  /* =====================================================================
     EINSTELLUNGEN – ohne Programmierkenntnisse anpassbar.
     0 = Sonntag, 1 = Montag … 6 = Samstag.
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
    vorlaufTage: 2,
    horizontTage: 84,
    empfaenger: 'joanna@lizardo-trageberatung.com'
  };

  /* =====================================================================
     CAL.COM – echte Kalenderanbindung.
     Sobald `benutzer` gesetzt ist, ersetzt die Cal.com-Buchung die eigene
     Terminstrecke. Den Wert findest du in deiner Buchungsadresse:
     cal.com/DEIN-BENUTZERNAME  ->  hier ohne Schrägstriche eintragen.
     Die Kurznamen der Terminarten stehen bei Cal.com unter "Event Types".
     Ein API-Schlüssel wird NICHT gebraucht und darf hier nie stehen –
     diese Datei ist für jeden im Netz lesbar.
     ===================================================================== */
  var CAL = {
    benutzer: 'joanna-lizardo-trageberatung',
    /* Bei Cal.com existiert bisher nur der Standardtermin "30min", deshalb
       führen alle drei Leistungen vorerst dorthin. Sobald bei Cal.com eigene
       Terminarten angelegt sind (Event Types), hier deren Kurznamen eintragen –
       zum Beispiel 'basisberatung'. Mehr dazu in der README, Abschnitt 4.1. */
    terminarten: {
      'Basisberatung': '30min',
      'Trage-Check': '30min',
      'Folgeberatung': '30min'
    },
    standard: '30min'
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

  /* --- Hilfsfunktionen --------------------------------------------------- */
  function tagesStart(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function iso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function langesDatum(d) {
    return WOCHENTAGE[d.getDay()] + ', ' + d.getDate() + '. ' + MONATE[d.getMonth()] + ' ' + d.getFullYear();
  }
  function mailto(betreff, zeilen) {
    return 'mailto:' + TERMINE.empfaenger +
      '?subject=' + encodeURIComponent(betreff) +
      '&body=' + encodeURIComponent(zeilen.join('\n'));
  }

  /* --- Cal.com: Einwilligung einholen, dann Kalender laden --------------- */
  var calBereich = document.getElementById('cal-bereich');

  if (calBereich && CAL.benutzer) {
    var eigeneStrecke = document.getElementById('terminstrecke');
    if (eigeneStrecke) { eigeneStrecke.hidden = true; }
    calBereich.hidden = false;

    var knopf = calBereich.querySelector('[data-consent-load]');
    var rahmen = calBereich.querySelector('.cal-frame');
    var box = calBereich.querySelector('.consent');

    knopf.addEventListener('click', function () {
      knopf.disabled = true;
      knopf.textContent = 'Kalender wird geladen …';

      /* Offizielles Cal.com-Einbettungsskript, erst nach dem Klick */
      (function (C, A, L) {
        var d = C.document;
        C.Cal = C.Cal || function () {
          var cal = C.Cal, ar = arguments;
          if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; }
          if (ar[0] === L) {
            var api = function () { api.q.push(arguments); };
            api.q = []; C.Cal.ns[ar[1]] = api; cal.q.push(ar); return;
          }
          cal.q.push(ar);
        };
      })(window, 'https://app.cal.com/embed/embed.js', 'init');

      var wunsch = new URLSearchParams(window.location.search).get('leistung') || '';
      var slug = CAL.terminarten[wunsch] || CAL.standard;

      window.Cal('init', { origin: 'https://cal.com' });
      window.Cal('inline', {
        elementOrSelector: '.cal-frame',
        calLink: CAL.benutzer + '/' + slug,
        layout: 'month_view'
      });
      window.Cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });

      box.hidden = true;
      rahmen.setAttribute('aria-label', 'Terminkalender');
    });
  }

  /* --- Eigene Terminstrecke (aktiv, solange Cal.com nicht gesetzt ist) ---- */
  var wizard = document.getElementById('terminstrecke');

  if (wizard && !(calBereich && CAL.benutzer)) {
    var steps = [].slice.call(wizard.querySelectorAll('.wizard__step'));
    var bar = wizard.querySelector('.wizard__bar');
    var count = wizard.querySelector('.wizard__count');
    var btnBack = wizard.querySelector('[data-back]');
    var btnNext = wizard.querySelector('[data-next]');
    var btnSend = wizard.querySelector('[data-send]');
    var fehler = wizard.querySelector('[data-fehler]');
    var status = wizard.querySelector('[data-status]');
    var aktuell = 0;

    var daten = { leistung: '', datum: null, zeit: '' };

    /* Fortschrittsbalken aufbauen */
    steps.forEach(function () {
      var li = document.createElement('li');
      bar.appendChild(li);
    });

    function zeigeSchritt(i) {
      aktuell = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach(function (s, n) { s.setAttribute('data-active', String(n === aktuell)); });
      [].slice.call(bar.children).forEach(function (li, n) {
        li.setAttribute('data-done', String(n <= aktuell));
      });
      count.textContent = 'Schritt ' + (aktuell + 1) + ' von ' + steps.length;
      btnBack.hidden = aktuell === 0;
      btnNext.hidden = aktuell === steps.length - 1;
      btnSend.hidden = aktuell !== steps.length - 1;
      fehler.hidden = true;
      if (aktuell === steps.length - 1) { baueUebersicht(); }
      var h = steps[aktuell].querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    }

    /* Auswahlkarten (Leistung) */
    [].slice.call(wizard.querySelectorAll('.choice')).forEach(function (b) {
      b.addEventListener('click', function () {
        var gruppe = b.getAttribute('data-group');
        [].slice.call(wizard.querySelectorAll('.choice[data-group="' + gruppe + '"]'))
          .forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        daten[gruppe] = b.getAttribute('data-value');
        fehler.hidden = true;
      });
    });

    /* Kalender */
    var cal = wizard.querySelector('#kalender');
    if (cal) {
      var heute = tagesStart(new Date());
      var frueheste = new Date(heute); frueheste.setDate(frueheste.getDate() + TERMINE.vorlaufTage);
      var spaeteste = new Date(heute); spaeteste.setDate(spaeteste.getDate() + TERMINE.horizontTage);
      var ansicht = new Date(frueheste.getFullYear(), frueheste.getMonth(), 1);

      var elMonat = cal.querySelector('.cal__month');
      var elGrid = cal.querySelector('.cal__grid');
      var elPrev = cal.querySelector('[data-cal-prev]');
      var elNext = cal.querySelector('[data-cal-next]');
      var elSlots = wizard.querySelector('#zeitfenster');
      var elSlotsHint = wizard.querySelector('#zeitfenster-hinweis');

      var waehlbar = function (d) {
        return d >= frueheste && d <= spaeteste && !!TERMINE.zeiten[d.getDay()];
      };

      var zeigeSlots = function () {
        elSlots.innerHTML = '';
        if (!daten.datum) {
          elSlotsHint.textContent = 'Bitte zuerst einen Tag auswählen.';
          elSlotsHint.hidden = false;
          return;
        }
        var zeiten = TERMINE.zeiten[daten.datum.getDay()] || [];
        elSlotsHint.hidden = zeiten.length > 0;
        zeiten.forEach(function (z) {
          var li = document.createElement('li');
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'slot';
          b.textContent = z + ' Uhr';
          b.setAttribute('aria-pressed', String(daten.zeit === z));
          b.addEventListener('click', function () {
            daten.zeit = z;
            zeigeSlots();
            fehler.hidden = true;
          });
          li.appendChild(b);
          elSlots.appendChild(li);
        });
      };

      var zeichne = function () {
        elMonat.textContent = MONATE[ansicht.getMonth()] + ' ' + ansicht.getFullYear();
        elGrid.innerHTML = '';
        var ersterTag = new Date(ansicht.getFullYear(), ansicht.getMonth(), 1);
        var offset = (ersterTag.getDay() + 6) % 7;
        var tage = new Date(ansicht.getFullYear(), ansicht.getMonth() + 1, 0).getDate();

        for (var i = 0; i < offset; i++) { elGrid.appendChild(document.createElement('span')); }
        for (var t = 1; t <= tage; t++) {
          var d = new Date(ansicht.getFullYear(), ansicht.getMonth(), t);
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'cal__day' + (d.getTime() === heute.getTime() ? ' cal__day--today' : '');
          b.textContent = String(t);
          b.setAttribute('aria-label', langesDatum(d));
          if (!waehlbar(d)) {
            b.disabled = true;
          } else {
            b.setAttribute('aria-pressed', String(!!daten.datum && daten.datum.getTime() === d.getTime()));
            (function (tag) {
              b.addEventListener('click', function () {
                daten.datum = tag; daten.zeit = '';
                zeichne(); zeigeSlots(); fehler.hidden = true;
              });
            })(d);
          }
          elGrid.appendChild(b);
        }
        elPrev.disabled = new Date(ansicht.getFullYear(), ansicht.getMonth(), 0) < frueheste;
        elNext.disabled = new Date(ansicht.getFullYear(), ansicht.getMonth() + 1, 1) > spaeteste;
      };

      elPrev.addEventListener('click', function () {
        ansicht = new Date(ansicht.getFullYear(), ansicht.getMonth() - 1, 1); zeichne();
      });
      elNext.addEventListener('click', function () {
        ansicht = new Date(ansicht.getFullYear(), ansicht.getMonth() + 1, 1); zeichne();
      });
      zeichne(); zeigeSlots();
    }

    /* Prüfung je Schritt */
    function feld(name) {
      var el = wizard.querySelector('[name="' + name + '"]');
      return el ? el.value.trim() : '';
    }
    function pruefe(i) {
      var s = steps[i];
      var art = s.getAttribute('data-require');
      if (art === 'leistung' && !daten.leistung) { return 'Bitte wähle eine Leistung aus.'; }
      if (art === 'termin') {
        if (!daten.datum) { return 'Bitte wähle einen Tag aus.'; }
        if (!daten.zeit) { return 'Bitte wähle eine Uhrzeit aus.'; }
      }
      var pflicht = [].slice.call(s.querySelectorAll('[required]'));
      for (var n = 0; n < pflicht.length; n++) {
        var f = pflicht[n];
        if (f.checkValidity()) { continue; }
        f.focus();
        /* Eigene Texte statt der Browsermeldung – die kommt sonst in der
           Browsersprache und nicht auf Deutsch. */
        if (f.type === 'checkbox') {
          return 'Bitte bestätige die Datenschutzerklärung.';
        }
        if (f.type === 'email' && f.value.trim()) {
          return 'Bitte gib eine gültige E-Mail-Adresse ein.';
        }
        var label = s.querySelector('label[for="' + f.id + '"]');
        var name = label ? label.textContent.replace('*', '').trim() : 'dieses Feld';
        return 'Bitte fülle das Feld „' + name + '“ aus.';
      }
      return '';
    }

    function baueUebersicht() {
      var dl = wizard.querySelector('[data-uebersicht]');
      var zeilen = [
        ['Leistung', daten.leistung || '–'],
        ['Wunschtermin', daten.datum ? langesDatum(daten.datum) + ', ' + daten.zeit + ' Uhr' : '–'],
        ['Beratungsort', [feld('strasse'), (feld('plz') + ' ' + feld('ort')).trim()].filter(Boolean).join(', ') || '–'],
        ['Name', feld('name') || '–'],
        ['E-Mail', feld('email') || '–'],
        ['Telefon', feld('telefon') || '–'],
        ['Alter des Kindes / SSW', feld('alter') || '–']
      ];
      dl.innerHTML = '';
      zeilen.forEach(function (z) {
        var div = document.createElement('div');
        var dt = document.createElement('dt'); dt.textContent = z[0];
        var dd = document.createElement('dd'); dd.textContent = z[1];
        div.appendChild(dt); div.appendChild(dd);
        dl.appendChild(div);
      });
    }

    btnNext.addEventListener('click', function () {
      var msg = pruefe(aktuell);
      if (msg) { fehler.textContent = msg; fehler.hidden = false; return; }
      zeigeSchritt(aktuell + 1);
    });
    btnBack.addEventListener('click', function () { zeigeSchritt(aktuell - 1); });

    btnSend.addEventListener('click', function () {
      var msg = pruefe(aktuell);
      if (msg) { fehler.textContent = msg; fehler.hidden = false; return; }
      var zeilen = [
        'Leistung: ' + daten.leistung,
        'Wunschtermin: ' + (daten.datum ? iso(daten.datum) + ' ' + daten.zeit : '–'),
        '',
        'Beratungsort (Hausbesuch):',
        feld('strasse'),
        (feld('plz') + ' ' + feld('ort')).trim(),
        '',
        'Name: ' + feld('name'),
        'E-Mail: ' + feld('email'),
        'Telefon: ' + (feld('telefon') || '–'),
        'Alter des Kindes / SSW: ' + (feld('alter') || '–'),
        '',
        'Nachricht:',
        feld('nachricht') || '–'
      ];
      window.location.href = mailto('Terminanfrage Trageberatung – ' + (feld('name') || 'Website'), zeilen);
      status.hidden = false;
      status.textContent = 'Dein E-Mail-Programm wurde mit der fertigen Anfrage geöffnet. ' +
        'Bitte noch auf „Senden“ klicken – du bekommst innerhalb von zwei Werktagen eine Bestätigung.';
    });

    /* Vorauswahl über den Link, z. B. termin.html?leistung=Trage-Check */
    var vorwahl = new URLSearchParams(window.location.search).get('leistung');
    if (vorwahl) {
      var treffer = wizard.querySelector('.choice[data-value^="' + vorwahl.replace(/"/g, '') + '"]');
      if (treffer) { treffer.click(); }
    }

    zeigeSchritt(0);
  }

  /* --- Einfaches Kontaktformular ----------------------------------------- */
  var formulare = document.querySelectorAll('form[data-mailto]');
  Array.prototype.forEach.call(formulare, function (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) { return; }
      e.preventDefault();
      var val = function (n) {
        var f = form.elements[n];
        return f && f.value ? f.value.trim() : '';
      };
      var zeilen = [
        'Name: ' + val('name'),
        'E-Mail: ' + val('email'),
        'Telefon: ' + (val('telefon') || '–'),
        'Anliegen: ' + val('anliegen'),
        'Alter des Kindes / SSW: ' + (val('alter') || '–'),
        '',
        'Nachricht:',
        val('nachricht') || '–'
      ];
      window.location.href = mailto(
        (form.getAttribute('data-subject') || 'Anfrage') + ' – ' + (val('name') || 'Website'), zeilen);
      var st = form.querySelector('[role="status"]');
      if (st) {
        st.hidden = false;
        st.textContent = 'Dein E-Mail-Programm wurde mit der fertigen Nachricht geöffnet. Bitte noch auf „Senden“ klicken.';
      }
    });
  });
})();
