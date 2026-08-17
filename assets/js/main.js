/*!
 * Joanna Lizardo – Trageberatung Stuttgart
 * Kleines, abhängigkeitsfreies Skript: Navigation, Sticky-Header,
 * sanfte Einblendungen, Formular-Versand per E-Mail-Programm.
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
      if (window.innerWidth >= 992) { setOpen(false); }
    });
  }

  /* --- Header-Schatten beim Scrollen ------------------------------------ */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- Sanftes Einblenden ------------------------------------------------ */
  var reveals = document.querySelectorAll('.reveal');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reveals.length && !reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 80 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* --- Aktuelles Jahr in der Fußzeile ------------------------------------ */
  var year = document.querySelector('[data-current-year]');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  /* --- Kontaktformular ---------------------------------------------------
     Ohne Backend wird die Anfrage im E-Mail-Programm der Besucherin geöffnet.
     Sobald ein Formulardienst (z. B. Formspree) eingerichtet ist, genügt es,
     im <form> das Attribut data-mailto zu entfernen und action/method zu setzen.
     ---------------------------------------------------------------------- */
  var form = document.querySelector('form[data-mailto]');
  if (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) { return; }
      e.preventDefault();

      var val = function (name) {
        var f = form.elements[name];
        if (!f) { return ''; }
        return (f.value || '').trim();
      };

      var lines = [
        'Name: ' + val('name'),
        'E-Mail: ' + val('email'),
        'Telefon: ' + (val('telefon') || '–'),
        'Anliegen: ' + val('anliegen'),
        'Alter des Kindes / SSW: ' + (val('alter') || '–'),
        'Wunschtermin: ' + (val('termin') || '–'),
        '',
        'Nachricht:',
        val('nachricht')
      ];

      var subject = 'Anfrage Trageberatung – ' + (val('name') || 'Website');
      window.location.href = form.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));

      var status = document.getElementById('form-status');
      if (status) {
        status.hidden = false;
        status.textContent = 'Dein E-Mail-Programm wurde mit der fertigen Nachricht geöffnet. ' +
          'Bitte noch auf „Senden“ klicken – oder schreib mir einfach direkt.';
      }
    });
  }
})();
