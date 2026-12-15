# Website Joanna Lizardo – Trageberatung & Physiotherapie, Stuttgart-Sillenbuch

Statische Website (HTML/CSS/JS, kein Build-Prozess, keine Abhängigkeiten).
Sie lädt **keine externen Ressourcen** – Schriften liegen selbst gehostet im
Repository, es gibt kein Tracking und keine eingebettete Karte. Das vereinfacht
die DSGVO-Situation erheblich und macht die Seite sehr schnell.

---

## 0. Go-Live-Checkliste

**Pflicht vor dem Livegang**

- [x] **Domain gekauft:** `lizardo-trageberatung.com` (DNS bei Cloudflare).
- [ ] **Domain verbinden:** In Vercel unter *Project → Settings → Domains*
      `lizardo-trageberatung.com` und `www.lizardo-trageberatung.com`
      (Weiterleitung auf die Hauptdomain) hinzufügen. In Cloudflare unter
      *DNS → Records* setzen, jeweils **Proxy aus (graue Wolke, „DNS only“)**:
      `A  @  76.76.21.21` und `CNAME  www  cname.vercel-dns.com`.
      Zeigt Vercel andere Werte an, gelten die von Vercel.
- [ ] **E-Mail-Adresse** `joanna@lizardo-trageberatung.com` beim Domainanbieter anlegen –
      sie steht überall auf der Seite und in `assets/js/main.js`.
- [x] **Pflichtangaben** (Adresse, Telefon, USt., Zahlung, Storno) sind ausgefüllt.
- [ ] **AGB und Widerrufsbelehrung** prüfen lassen (Vorlagen, keine
      Rechtsberatung).
- [ ] **Formular testen:** eine Testanfrage über „Termin buchen“ senden.
- [ ] **Cal.com-API-Schlüssel widerrufen**, falls noch nicht geschehen.

**Kann nach dem Livegang folgen**

- [ ] Bild für die Startseite (`assets/img/hero.jpg`)
- [ ] neues Logo
- [ ] Cal.com wieder einbinden, sobald der AV-Vertrag geklärt ist
- [ ] Google Unternehmensprofil und Search Console (Abschnitt 7)

**Hinweis zur Pflege:** Die Seiten werden direkt im HTML bearbeitet. Kopf- und
Fußzeile stehen in jeder Datei; bei Änderungen dort bitte alle Seiten anpassen.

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
| `index.html` | Hero, Kurzprofil, drei Formate, Rahmen, Ablauf | Trageberatung Stuttgart Ostfildern |
| `termin.html` | Terminanfrage per Formular | Termin Trageberatung |
| `preise.html` | Drei Preistafeln, Hinweise, Entscheidungshilfe | Trageberatung Preise |
| `ueber-mich.html` | Persönliches Profil mit Foto, Qualifikation, Fortbildungen | Physiotherapeutin Stuttgart |
| `kontakt.html` | Formular, Erreichbarkeit, Einzugsgebiet | Kontakt Trageberatung |
| `impressum.html` · `datenschutz.html` · `agb.html` · `widerruf.html` · `404.html` | Rechtstexte und Fehlerseite | – |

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

## 4. Terminanfrage und Kontakt

Termin- und Kontaktformular schicken die Angaben über **Web3Forms**
(`web3forms.com`) als E-Mail an `joanna@lizardo-trageberatung.com`. Der
öffentliche Access Key steht als verstecktes Feld `access_key` in
`termin.html` und `kontakt.html`; er erlaubt nur Versand an diese Adresse.

Klappt das Senden nicht, zeigt die Seite E-Mail-Adresse und Telefonnummer an.

**Automatische Eingangsbestätigung:** läuft als Google-Apps-Skript in Joannas
Gmail, Code in `docs/gmail-autoantwort.gs` (Einrichtung: Funktion
`einrichten` einmal ausführen). Das Skript erkennt Formular-Mails am Betreff
„Terminanfrage Trageberatung“ / „Anfrage Trageberatung“ – diese Betreffe in
den Formularen nicht ändern, ohne das Skript anzupassen.

**Rechnungen:** `docs/rechnung/rechnung.js` erzeugt eine PDF-Rechnung aus einer
JSON-Datei (Vorlage: `docs/rechnung/beispiel-trage-check.json`), Aufruf
`node docs/rechnung/rechnung.js daten.json Rechnung_2026-001.pdf`. Fertige
Rechnungen nie ins Repository legen – sie enthalten Kundendaten.

### 4.1 Cal.com (pausiert)

Die Cal.com-Einbettung ist entfernt, bis der Auftragsverarbeitungsvertrag und
der Serverstandort geklärt sind (Anfrage an support@cal.com). Der frühere Code
liegt in der Git-Historie (Commit `a2399ca`, Konto
`cal.com/joanna-lizardo-trageberatung`). Für die Einbettung wird **kein**
API-Schlüssel gebraucht – nie einen in dieses Repository schreiben.

## 5. Vor dem Livegang – Checkliste

### 5.1 Pflichtangaben

Alle offenen Stellen sind im Browser **gelb markiert** (`<span class="todo">`)
und können nicht versehentlich live gehen.
Suchen mit: `grep -rn 'class="todo"' *.html`

- [ ] **Straße und Hausnummer** – `kontakt.html`, `impressum.html`, `datenschutz.html`
- [ ] **Telefonnummer** – Fußzeile aller Seiten, `termin.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`
- [ ] **E-Mail-Adresse** – aktuell überall `joanna@lizardo-trageberatung.com` (Platzhalter), auch in `assets/js/main.js`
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

Überall ist `https://lizardo-trageberatung.com` hinterlegt (canonical, Open Graph,
JSON-LD, `sitemap.xml`, `robots.txt`). Bei anderer Domain:

```bash
grep -rl 'lizardo-trageberatung.com' . --include='*.html' --include='*.xml' --include='*.txt' \
  | xargs sed -i 's|www\.joanna-lizardo\.de|neue-domain\.de|g'
```

Zusätzlich in `index.html` im JSON-LD `"streetAddress": "BITTE-ERGAENZEN"` ersetzen.

### 5.3 Bilder

Die Seite nutzt zwei Bilder, beide optional – fehlt eines, steht dort ein
gestrichelter Platzhalter statt eines kaputten Bildsymbols.

| Datei | Wo | Status |
|---|---|---|
| `assets/img/joanna.jpg` | Über mich, neben dem Profiltext | vorhanden |
| `assets/img/hero.jpg` | Startseite, Hero | **fehlt noch** |

Beide im Hochformat 4:5, empfohlen 1200 × 1500 px und unter 250 kB. Zum
Hochladen auf GitHub: Ordner `assets/img/` → *Add file → Upload files*, exakter
Dateiname, *Commit changes*. Vercel deployt danach automatisch.

Das Portrait wurde beim Einsetzen von 2,4 MB auf 182 kB gebracht. Bitte auch
künftige Bilder vorher verkleinern – ein 2-MB-Bild bremst die Startseite auf
dem Handy deutlich.

**Ausschnitt ändern:** `assets/css/style.css`, Abschnitt 12,
`object-position: center`. Kleinere Prozentwerte im zweiten Wert rücken den
Ausschnitt nach oben, etwa `50% 25%`.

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

- **Preise:** Trage-Check 25 € pauschal, Basisberatung 65 €/Std., Folgeberatung
  30 €/Std., jede *angefangene* weitere Viertelstunde 10 €.
- **Einzugsgebiet:** Stuttgart und Ostfildern, dort ohne Anfahrtskosten. Darüber
  hinaus nach Absprache – ein Kilometersatz ist bewusst nicht mehr genannt.
- **Kaution:** entspricht dem Originalpreis der ausgeliehenen Trage.
- **Begleitung:** eine erwachsene Begleitperson. <span>Achtung: im Feedback war
  einmal von einer, einmal von zwei Personen die Rede – aktuell steht überall
  „eine erwachsene Begleitperson“.</span>
- Die Texte vermeiden bewusst Heilversprechen. Formulierungen wie „gilt als
  hüftfreundlich“ statt „ist gesund“ sind mit Blick auf das
  Heilmittelwerbegesetz gewählt.
- Im Impressum steht weiterhin eine ladungsfähige Anschrift. Die ist gesetzlich
  vorgeschrieben, auch wenn dort nicht beraten wird.
- Entfernt wurden die Seiten `trageberatung.html` und `faq.html`. Der Rahmen-Block
  von der Trageberatungsseite steht jetzt auf der Startseite.
