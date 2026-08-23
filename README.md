# Website Joanna Lizardo – Trageberatung & Physiotherapie, Stuttgart-Sillenbuch

Statische Website (HTML/CSS/JS, kein Build-Prozess, keine Abhängigkeiten).
Sie lädt **keine externen Ressourcen** – Schriften liegen selbst gehostet im
Repository, es gibt kein Tracking und keine eingebettete Karte. Das vereinfacht
die DSGVO-Situation erheblich und macht die Seite sehr schnell.

---

## 1. Designgrundlage

Die Seite setzt das übergebene Canva-Design-System um: ein einziger Akzent
(Violett `#a370fc`), weißer Grund, schwarze Schrift, keine Rundungen, keine
Schatten, 8-px-Raster und eine flache Typo-Skala, in der die Hierarchie allein
über das Schriftgewicht entsteht (400 gegen 600).

| Token aus dem System | Umsetzung |
|---|---|
| `primary #a370fc` / `on-primary #ffffff` | Buttons, aktive Zustände, Akzentflächen, ganze Sektionsbänder |
| `background #ffffff`, `text #000000`, `text-muted #1a1a1a` | exakt übernommen |
| Typo: display = heading = body, 28 px, 1.3 | eine Familie, zwei Gewichte, `h1`–`h4` mit `font-size: 1em` |
| Spacing 8 / 16 / 24 / 40 | alle Abstände als Vielfache; keine Zwischenwerte |
| kein Radius, kein Schatten | Trennung ausschließlich über Kontur und Fläche |
| `easing: ease`, 180 ms | einzige Motion-Regel, plus `prefers-reduced-motion` |
| Touch-Ziel 44 × 44 px | alle Buttons, Links, Kalendertage, Zeitfenster |
| Fokus 2 px Kontur | `outline: 2px solid var(--primary)` mit 2 px Versatz |

### Bewusste Abweichungen

Drei Stellen ließen sich nicht wörtlich übernehmen, ohne die Seite unbrauchbar
zu machen. Sie sind hier dokumentiert, damit die Entscheidung nachvollziehbar
bleibt:

1. **Schriftgröße fließend statt fix 28 px.** Das System nennt 28 px und merkt
   selbst an, dass Komponenten unterhalb von 640 px kleiner werden müssen.
   Deutsche Komposita wie „physiotherapeutischer“ sind bei 28 px rund 330 px
   breit. Die Größe wächst deshalb fließend von 18 px (Telefon) auf die vollen
   28 px ab 1200 px: `clamp(18px, calc(18px + (100vw - 640px) * 0.01786), 28px)`.

2. **Zweiter Breakpoint bei 900 px für Spaltenwechsel.** Mit nur einem
   Breakpoint bei 640 px entstehen zweispaltige Layouts mit rund 250 px
   Spaltenbreite – bei diesem Schriftgrad unlesbar und mit Überlauf. 640 px
   steuert weiterhin Innenabstände und Ränder, die Spaltenumschaltung liegt bei
   900 px.

3. **Abgeleiteter UI-Grad (16 px).** Navigation, Beschriftungen, Tabellenzellen
   und Bildunterschriften nutzen 16 px. Das System misst nur display, heading
   und body; bei 28 px passt die Navigation auf keinem Laptop in eine Zeile.

### Korrektur am Design-System

Das System gibt für Weiß auf `#a370fc` einen Kontrast von 7,2 : 1 an und stuft
ihn als WCAG-AA-konform ein. Nachgerechnet sind es **3,34 : 1**. Das genügt nur
für großen Text (ab 24 px beziehungsweise 18,66 px fett) und fällt für normale
Textgrößen durch. Umgesetzt ist deshalb: Weiß auf Violett nur bei großem Text
und Buttons ab 44 px Höhe; kleinere Beschriftungen auf violettem Grund stehen in
Schwarz (`#000000` auf `#a370fc` = 6,28 : 1, AA für alle Größen).

Alle Farben und Abstände stehen als Variablen oben in `assets/css/style.css`
(Abschnitt „2 · Tokens“).

## 2. Seitenstruktur

| Datei | Inhalt | Haupt-Keyword |
|---|---|---|
| `index.html` | Hero mit Fotoplatz, Kennzahlen, Leistungen, Ablauf, Qualifikation, FAQ | Trageberatung Stuttgart |
| `termin.html` | Terminstrecke in fünf Schritten (Leistung, Adresse, Zeit, Kontakt, Übersicht) | Termin Trageberatung Stuttgart |
| `trageberatung.html` | Ansatz, Vergleich aller sechs Tragesysteme, Rahmen, Abgrenzung | Trageberatung Ablauf |
| `preise.html` | Drei Preistafeln nebeneinander, Anfahrt, Organisatorisches | Trageberatung Preise |
| `ueber-mich.html` | Profil mit Fotoplatz, Qualifikation auf einen Blick, Haltung | Physiotherapeutin Stuttgart |
| `faq.html` | 16 Fragen mit FAQ-Markup für Google | Fragen Trageberatung |
| `kontakt.html` | Formular, Erreichbarkeit, Einzugsgebiet | Kontakt Trageberatung |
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

## 4. Terminstrecke anpassen

Die Buchung läuft in fünf Schritten (Leistung, Adresse, Wunschtermin, Kontakt,
Übersicht). Die wählbaren Zeiten stehen oben in `assets/js/main.js`:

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
Von den Preiskarten führt ein Link mit Vorauswahl, z. B.
`termin.html?leistung=Trage-Check`.

### 4.1 Cal.com – Anbindung an den Google-Kalender

**Die Anbindung ist aktiv.** Buchungsadresse:
`cal.com/joanna-lizardo-trageberatung`

Auf der Seite „Termin buchen“ erscheint der Cal.com-Kalender; die frühere
eigene Terminstrecke ist dadurch abgeschaltet (der Code bleibt als Rückfalllösung
liegen und wird wieder aktiv, sobald `benutzer` in `assets/js/main.js` leer ist).

**Noch offen: eigene Terminarten**

Bei Cal.com existiert bisher nur der Standardtermin `30min`. Deshalb führen
aktuell alle drei Leistungen dorthin. Sinnvoll wären drei eigene Terminarten:

| Terminart | Kurzname | Dauer |
|---|---|---|
| Basisberatung | `basisberatung` | 60 Min. |
| Trage-Check | `trage-check` | 30 Min. |
| Folgeberatung | `folgeberatung` | 60 Min. |

Anlegen unter *Event Types*, danach in `assets/js/main.js` im Block `CAL` die
Kurznamen eintragen:

```js
terminarten: {
  'Basisberatung': 'basisberatung',
  'Trage-Check':   'trage-check',
  'Folgeberatung': 'folgeberatung'
},
standard: 'basisberatung'
```

Damit wählt der Link von den Preistafeln (`termin.html?leistung=Trage-Check`)
automatisch die passende Terminart vor.

**Ebenfalls empfohlen:** bei jeder Terminart unter *Advanced → Booking questions*
zwei Pflichtfelder ergänzen – **Adresse des Beratungsortes** (wegen der Anfahrt)
und **Alter des Kindes / SSW**. Ohne diese Felder fehlen Joanna genau die
Angaben, die die frühere Strecke abgefragt hat.

**Verfügbarkeiten pflegen**

Unter *Availability* bei Cal.com. Ist der Google-Kalender verbunden
(*Settings → Calendars*), verschwinden belegte Zeiten automatisch aus der
Buchung, und bestätigte Termine landen direkt im Google-Kalender. Ab dann
pflegt Joanna nur noch ihren gewohnten Kalender.

**Wie die Einwilligung gelöst ist**

Der Kalender lädt nicht von selbst. Besucherinnen sehen zuerst einen Hinweis mit
der Schaltfläche „Kalender laden“; erst der Klick lädt das Skript von
`app.cal.com`. Vorher geht keine einzige Anfrage nach außen – mit
mitgeschnittenem Netzwerkverkehr geprüft. Dadurch bleibt die Seite im
Auslieferungszustand frei von externen Diensten, die Einwilligung nach
Art. 6 Abs. 1 lit. a DSGVO ist sauber eingeholt, und ein Cookie-Banner wird
nicht nötig.

Abschnitt 5a der Datenschutzerklärung beschreibt das bereits. Dort sind noch
zwei Stellen gelb markiert: Auftragsverarbeitungsvertrag mit Cal.com bestätigen
und Serverstandort ergänzen (EU-Hosting ist bei Cal.com wählbar).

**Kein API-Schlüssel**

Für die Einbettung wird **kein** Cal.com-API-Schlüssel gebraucht, und es darf
auch keiner in dieses Repository. Alle Dateien hier sind öffentlich lesbar; ein
`cal_live_`-Schlüssel gewährt vollen Zugriff auf das Cal.com-Konto. Schlüssel
sind nur für serverseitige Automatisierung gedacht. Ist versehentlich einer
öffentlich geworden, sofort unter *Settings → Developer → API keys* widerrufen
und neu erzeugen.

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
- [ ] **Einzugsgebiet prüfen** – aktuell „Raum Stuttgart“, Anfahrt 0,60 €/km ab Stuttgart
- [ ] **Trageberatungs-Ausbildung** (Institut, Jahr) – `ueber-mich.html`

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

### 5.3 Foto von Joanna einsetzen

Die Seite erwartet **eine einzige Datei**:

```
assets/img/joanna.jpg
```

Sobald sie im Repository liegt, erscheint das Foto automatisch an beiden
Stellen – im Hero der Startseite und neben dem Profiltext auf „Über mich“.
Am HTML muss nichts geändert werden. Fehlt die Datei, bleibt der gestrichelte
Platzhalter stehen; kaputte Bildsymbole gibt es nicht.

**Hochladen ohne Git**, direkt auf GitHub:

1. github.com/greenducktape/physioweb öffnen
2. in den Ordner `assets/img/` wechseln
3. *Add file → Upload files*, die Datei hineinziehen
4. Dateiname exakt `joanna.jpg` (klein geschrieben), dann *Commit changes*

Vercel deployt danach von allein, das Foto ist nach etwa einer Minute live.

**Zum Bild selbst:** Der Rahmen ist Hochformat 4:5. Ein quadratisches Foto
passt problemlos – es wird mittig beschnitten, der Ausschnitt liegt etwas
oberhalb der Mitte (`object-position: 50% 35%`), sodass das Gesicht im oberen
Drittel sitzt. Sinnvolle Größe: etwa 900 × 1125 px, unter 250 kB. Ist das Foto
deutlich größer, vorher verkleinern – sonst lädt die Startseite unnötig lang.

Soll der Ausschnitt anders sitzen, genügt eine Zeile in
`assets/css/style.css` (Abschnitt 12): `object-position` anpassen, kleinere
Prozentwerte rücken den Ausschnitt nach oben.

`assets/img/og-image.png` ist davon unabhängig – das Vorschaubild für
WhatsApp, Facebook & Co. (1200 × 630 px).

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

**Performance** – keine externen Requests, eine self-hostete Schrift mit
`preload` und `font-display: swap` (ca. 30 kB für Deutsch), ein CSS (ca. 36 kB),
ein JS (ca. 10 kB), alle Icons und Diagramme als Inline-SVG.

**Schriftlizenzen** – Instrument Sans steht unter der SIL Open Font License 1.1
und darf frei auf der eigenen Website eingesetzt werden. Die Dateien der zuvor
verwendeten Schrift Fraunces liegen weiterhin unter `assets/fonts/`, werden aber
nicht mehr geladen – sie können gelöscht werden, sobald diese Variante bleibt.

---

## 9. Inhaltliche Hinweise

- Preise (Trage-Check 30 €, Basisberatung 70 €/Std., Folgeberatung 30 €/Std.,
  je weitere 15 Minuten 10 €) stammen aus der Vorlage.
- **Die Website ist auf ein reines Hausbesuch-Modell ausgerichtet:** Es gibt
  keine Praxisräume, Joanna kommt zu den Familien nach Hause, Einzugsgebiet
  Raum Stuttgart, Anfahrt 0,60 € pro Kilometer ab Stuttgart. Diese Angabe steht
  auf Startseite, Preisseite, in der Terminstrecke, in den Fragen und im Fuß
  jeder Seite – beim Ändern also überall anpassen.
- Im Impressum steht weiterhin eine ladungsfähige Anschrift. Die ist gesetzlich
  vorgeschrieben, auch wenn dort nicht beraten wird.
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
