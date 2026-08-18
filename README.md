# Website Joanna Lizardo – Trageberatung & Physiotherapie, Stuttgart-Sillenbuch

Statische Website (HTML/CSS/JS, kein Build-Prozess, keine Abhängigkeiten).
Sie lädt **keine externen Ressourcen** – Schriften liegen selbst gehostet im
Repository, es gibt kein Tracking und keine eingebettete Karte. Das vereinfacht
die DSGVO-Situation erheblich und macht die Seite sehr schnell.

---

## 1. Designgrundlage

Das Layout setzt das Design-Briefing „Der Präzise Maximalist“ um. Die
Entscheidungen im Einzelnen:

| Vorgabe aus dem Briefing | Umsetzung |
|---|---|
| Vertrauen durch Substanz, viele Informationen, klar strukturiert | Nummerierte Abschnitte (01–06), Datenlisten, Vergleichstabellen statt Fließtext |
| Sachlich, 0 % verspielt | Keine Emojis, keine Abrundungen über 6 px, keine dekorativen Formen |
| Gedeckt & natürlich, warme Erdtöne, Terrakotta, Sand | Palette aus Sand (`#f7f2e9`), Waldgrün (`#1c2820`), Terrakotta (`#a34a26`), Moos (`#415a3a`) |
| Heller *und* dunkler Grundton | Bewusster Wechsel: helle Papierflächen, dunkelgrüne Vollbild-Bänder, Fußzeile dunkel |
| Schrift mit eigenem Charakter, organisch | **Fraunces** (variable Serif mit SOFT/WONK-Achsen) für Überschriften, **Instrument Sans** für Text |
| Frisch, klar aus 2026 | Editoriale Rasterlogik, Haarlinien, sehr große Displaygrößen, asymmetrische Spalten |
| Illustration & Grafik führen, Menschen eher nicht im Bild | Zwei eigene Vektordiagramme statt Fotos: Aufbau einer Tragehilfe, Schema der Trageposition |
| Nur dezente Hover-Effekte | Sämtliche Scroll-Animationen entfernt; Bewegung nur bei Hover und Zustandswechsel |
| Terminvereinbarung mit wenig Hürden | Eigene Seite `termin.html` mit Kalender: Tag → Uhrzeit → drei Felder → fertig |
| Vorerfahrungen und Kenntnisse zeigen | Kennzahlenband auf der Startseite, Datenblock „Kenntnisse und Schwerpunkte“, ausführlicher Werdegang |

Alle Farben, Abstände und Schriftgrößen stehen als Variablen oben in
`assets/css/style.css` (Abschnitt „2 · Tokens“). Eine Änderung dort wirkt auf
die gesamte Seite.

---

## 2. Seitenstruktur

| Datei | Inhalt | Haupt-Keyword |
|---|---|---|
| `index.html` | Hero, Kennzahlen, Leistungen, sechs Prüfpunkte mit Diagramm, Ablauf, Qualifikation, FAQ | Trageberatung Stuttgart Sillenbuch |
| `termin.html` | Terminkalender mit Uhrzeitwahl und Anfrageformular | Termin Trageberatung Stuttgart |
| `trageberatung.html` | Ansatz, Vergleich aller sechs Tragesysteme, Rahmen, Abgrenzung | Trageberatung Ablauf |
| `preise.html` | Drei Angebote, Vergleichstabelle, Organisatorisches, Entscheidungshilfe | Trageberatung Preise |
| `ueber-mich.html` | Profil, Kenntnisse, Werdegang, Ausbildung, Fortbildungen, Haltung | Physiotherapeutin Stuttgart |
| `faq.html` | 16 Fragen mit FAQ-Markup für Google | Fragen Trageberatung |
| `kontakt.html` | Formular, Erreichbarkeit, Anfahrt | Kontakt Trageberatung |
| `impressum.html` · `datenschutz.html` · `404.html` | Rechtstexte und Fehlerseite | – |

Weiter: `robots.txt`, `sitemap.xml`, `site.webmanifest`, `.nojekyll`,
`assets/css/style.css`, `assets/js/main.js`, `assets/fonts/`, `assets/img/`.

---

## 3. Lokal ansehen

```bash
python3 -m http.server 8000
# danach im Browser: http://localhost:8000
```

Ein Doppelklick auf `index.html` funktioniert auch, dann werden Schriften und
Manifest aber nicht aufgelöst.

---

## 4. Terminkalender anpassen

Die Zeiten stehen ganz oben in `assets/js/main.js` im Block `TERMINE` und lassen
sich ohne Programmierkenntnisse ändern:

```js
var TERMINE = {
  zeiten: {
    1: ['09:00', '11:00', '14:00', '16:00'],   // 1 = Montag
    ...
    6: ['10:00', '12:00']                       // 6 = Samstag
  },
  vorlaufTage: 2,      // frühester wählbarer Termin ab heute
  horizontTage: 84,    // wie weit im Voraus gebucht werden kann
  empfaenger: 'hallo@joanna-lizardo.de'
};
```

Ein Wochentag ohne Eintrag ist automatisch nicht wählbar (aktuell Sonntag).
Die Auswahl passiert vollständig im Browser; es werden keine Daten gespeichert.

**Wichtig:** Der Kalender kennt keine echte Belegung – er erzeugt eine
*Terminanfrage*, die du bestätigst. Das ist auf der Seite auch so ausgewiesen.
Wenn später eine echte Belegungsprüfung gewünscht ist, lässt sich der Kalender
gegen einen Dienst wie Calendly oder eTermin austauschen; der Rest der Seite
bleibt unverändert.

---

## 5. Vor dem Livegang – Checkliste

### 5.1 Pflichtangaben

Alle offenen Stellen sind im Browser **gelb markiert** (`<span class="todo">`)
und können nicht versehentlich live gehen.
Suchen mit: `grep -rn 'class="todo"' *.html`

- [ ] **Straße und Hausnummer** – `kontakt.html`, `impressum.html`, `datenschutz.html`
- [ ] **Telefonnummer** – Fußzeile aller Seiten, `termin.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`
- [ ] **E-Mail-Adresse** – aktuell überall `hallo@joanna-lizardo.de` (Platzhalter), auch in `assets/js/main.js`
- [ ] **Aufsichtsbehörde** für die Berufsbezeichnung – `impressum.html`
- [ ] **Umsatzsteuer**: Kleinunternehmerregelung § 19 UStG *oder* USt-IdNr. – `impressum.html`, `preise.html`
- [ ] **Hosting-Anbieter + AV-Vertrag** – `datenschutz.html`
- [ ] **Stand-Datum** der Datenschutzerklärung – `datenschutz.html`
- [ ] **Zahlungsarten und Stornofrist** – `preise.html`, `termin.html`
- [ ] **Trageberatungs-Ausbildung** (Institut, Jahr) – `ueber-mich.html`
- [ ] **Nächste Haltestelle / Parken** – `kontakt.html`

> Impressum und Datenschutzerklärung sind sorgfältig vorbereitete Vorlagen,
> **keine Rechtsberatung**. Bitte vor der Veröffentlichung prüfen lassen und die
> rosa Hinweiskästen anschließend aus dem HTML löschen.

### 5.2 Domain eintragen

Überall ist `https://www.joanna-lizardo.de` hinterlegt (canonical, Open Graph,
JSON-LD, `sitemap.xml`, `robots.txt`). Bei anderer Domain:

```bash
grep -rl 'www.joanna-lizardo.de' . --include='*.html' --include='*.xml' --include='*.txt' \
  | xargs sed -i 's|www\.joanna-lizardo\.de|neue-domain\.de|g'
```

Zusätzlich in `index.html` im JSON-LD `"streetAddress": "BITTE-ERGAENZEN"` ersetzen.

### 5.3 Bilder – bewusst keine Pflicht

Dem Briefing folgend führen Illustration und Grafik, nicht Fotografie. Es gibt
deshalb **keine leeren Fotoplätze**; die Seite ist ohne ein einziges Foto
vollständig. Falls später doch Bilder gewünscht sind, eignen sich dokumentarische,
unbearbeitete Aufnahmen von Material und Details (Tuchgewebe, Schnallen, Steg) –
das passt zum Briefing besser als inszenierte Porträts. Für Aufnahmen mit fremden
Kindern oder Eltern immer eine schriftliche Einwilligung einholen.

`assets/img/og-image.png` ist das Vorschaubild für WhatsApp, Facebook & Co.
(1200 × 630 px) und kann ersetzt werden.

### 5.4 Formulare scharf schalten

Terminanfrage und Kontaktformular öffnen aktuell das E-Mail-Programm der
Besucherin – kein Server nötig, keine Datenübertragung an Dritte. Für echten
Versand:

1. Formulardienst wählen (z. B. Formspree, Basin oder ein PHP-Skript beim Hoster)
   und einen AV-Vertrag abschließen.
2. In `termin.html` und `kontakt.html` am `<form>` das Attribut `data-mailto`
   entfernen und stattdessen `action="…" method="post"` setzen.
3. Abschnitt 5 der Datenschutzerklärung entsprechend anpassen.

Das versteckte Feld `website` ist eine Honeypot-Falle gegen Spam – bitte stehen
lassen; ein Formulardienst sollte Einsendungen mit ausgefülltem `website`-Feld
verwerfen.

---

## 6. Hosting

Rein statische Dateien, läuft praktisch überall:

- **GitHub Pages** – Einstellungen → Pages → Branch wählen. Für eine eigene
  Domain zusätzlich eine Datei `CNAME` mit der Domain anlegen.
- **Netlify / Cloudflare Pages / Vercel** – Ordner verbinden, kein Build-Befehl,
  Publish-Verzeichnis `/`.
- **Klassisches Webhosting** – alle Dateien per FTP ins Web-Verzeichnis kopieren,
  dazu eine `.htaccess` mit `ErrorDocument 404 /404.html`.

HTTPS ist Pflicht und bei allen genannten Anbietern kostenlos enthalten.

---

## 7. Nach dem Livegang – Sichtbarkeit

1. **Google Unternehmensprofil** anlegen (kostenlos). Name, Adresse und Telefon
   exakt wie auf der Website – Google gleicht das ab. Das entscheidet über die
   Sichtbarkeit in der Kartenansicht und ist der größte einzelne Hebel.
2. **Google Search Console** einrichten und `sitemap.xml` einreichen.
3. **Bing Webmaster Tools** – zwei Minuten Aufwand, zusätzliche Reichweite.
4. **Einträge** in Hebammen-Netzwerken, Eltern-Portalen und regionalen
   Verzeichnissen; jeder Link von einer echten regionalen Seite hilft.
5. **Bewertungen** aktiv erbitten. Sobald es Rückmeldungen gibt, lohnt sich ein
   Testimonial-Abschnitt (echte Zitate, mit Einverständnis, gerne nur Vorname).

Sinnvolle Ausbaustufen: ein Ratgeberbereich mit vier bis sechs Artikeln
(„Anhock-Spreiz-Haltung einfach erklärt“, „Welche Trage für den Winter?“), eine
echte Online-Terminbuchung mit Belegungsprüfung und – falls Joanna Behandlungen
anbietet – eine eigene Unterseite Physiotherapie. Die Struktur ist darauf
vorbereitet.

---

## 8. Technische Details

**SEO** – eigene Titles und Descriptions je Seite (Längen geprüft), canonical,
Open Graph, Twitter Cards, strukturierte Daten (`LocalBusiness`, `Person`,
`Service`, `OfferCatalog`, `FAQPage`, `BreadcrumbList`, `ReserveAction`),
`sitemap.xml`, `robots.txt`, Rechtstexte auf `noindex`, genau eine H1 je Seite.

**Barrierefreiheit** – Skip-Link, sichtbare Fokusrahmen, `aria-current`,
verknüpfte Formularlabels, Statusmeldungen über `aria-live`, Kalender mit
`aria-pressed` und Tastaturbedienung, alle Farbkombinationen erfüllen WCAG AA
(geprüft), Beachtung von `prefers-reduced-motion`.

**Performance** – keine externen Requests, zwei self-hostete Schriften mit
`preload` und `font-display: swap` (zusammen ca. 150 kB für Deutsch), ein CSS
(ca. 36 kB), ein JS (ca. 10 kB), alle Icons und Diagramme als Inline-SVG.

**Schriftlizenzen** – Fraunces und Instrument Sans stehen unter der SIL Open Font
License 1.1 und dürfen frei auf der eigenen Website eingesetzt werden.

---

## 9. Inhaltliche Hinweise

- Preise (Trage-Check 30 €, Basisberatung 70 €/Std., Folgeberatung 30 €/Std.,
  je weitere 15 Minuten 10 €) und „Gut zu wissen“ stammen aus der Vorlage.
  Angepasst wurde der Ort: **Anfahrt außerhalb Stuttgart 0,60 €/km, Termine in
  Stuttgart-Sillenbuch und im Raum Stuttgart** – bitte prüfen, ob das passt.
- Die Texte sind bewusst sachlich und vermeiden Heilversprechen. Formulierungen
  wie „gilt als hüftfreundlich“ statt „ist gesund“ sind mit Blick auf das
  Heilmittelwerbegesetz gewählt; bitte beim Umformulieren darauf achten.
- An drei Stellen steht ausdrücklich, dass die Trageberatung keine medizinische
  Behandlung ist (`trageberatung.html`, `faq.html`, `impressum.html`). Das
  schafft Vertrauen und grenzt sauber ab.
- Die Angaben in der Systemvergleichstabelle (`trageberatung.html`) sind
  Richtwerte. Bitte fachlich gegenlesen und bei Bedarf an die eigene Praxis
  anpassen.
- Alle Texte duzen die Leserin, wie in der Vorlage.
