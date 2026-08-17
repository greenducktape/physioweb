# Website Joanna Lizardo – Trageberatung & Physiotherapie, Stuttgart Sillenbuch

Statische Website (reines HTML/CSS/JS, kein Build-Prozess, keine Abhängigkeiten).
Sie lädt schnell, funktioniert ohne JavaScript in den Grundfunktionen und lädt
**keine externen Ressourcen** – keine Google Fonts, kein Tracking, keine Karten-
Einbettung. Das vereinfacht die DSGVO-Situation erheblich.

---

## 1. Seitenstruktur

| Datei | Inhalt | Haupt-Keyword |
|---|---|---|
| `index.html` | Startseite: Leistungen, Ablauf, Kurz-Vita, FAQ-Auszug | Trageberatung Stuttgart Sillenbuch |
| `trageberatung.html` | Die Beratung im Detail: Inhalte, Ergonomie, Rahmen | Trageberatung Stuttgart – Ablauf |
| `preise.html` | Angebote & Preise, „Gut zu wissen“, Entscheidungshilfe | Trageberatung Preise |
| `ueber-mich.html` | Vita, Werdegang, Qualifikationen, Fortbildungen | Physiotherapeutin Stuttgart |
| `faq.html` | 16 häufige Fragen (mit FAQ-Markup für Google) | Fragen Trageberatung |
| `kontakt.html` | Kontaktformular, Kontaktdaten, Anfahrt | Termin Trageberatung Stuttgart |
| `impressum.html` | Impressum (Vorlage) | – |
| `datenschutz.html` | Datenschutzerklärung (Vorlage) | – |
| `404.html` | Fehlerseite | – |

Weitere Dateien: `robots.txt`, `sitemap.xml`, `site.webmanifest`, `.nojekyll`
sowie `assets/css/style.css`, `assets/js/main.js`, `assets/img/`.

---

## 2. Lokal ansehen

```bash
python3 -m http.server 8000
# danach im Browser: http://localhost:8000
```

Ein Doppelklick auf `index.html` funktioniert ebenfalls, nur der Manifest-Link
wird dann nicht aufgelöst.

---

## 3. Vor dem Livegang – Checkliste

### 3.1 Pflichtangaben (unbedingt!)

Alle offenen Stellen sind im Browser **gelb markiert** sichtbar
(`<span class="todo">…</span>`) und lassen sich so nicht übersehen.
Suchen mit: `grep -rn 'class="todo"' *.html`

- [ ] **Straße und Hausnummer** – in `kontakt.html`, `impressum.html`, `datenschutz.html`
- [ ] **Telefonnummer** – im Footer aller Seiten sowie in `kontakt.html`, `impressum.html`, `datenschutz.html`
- [ ] **E-Mail-Adresse** – aktuell überall `hallo@joanna-lizardo.de` (Platzhalter)
- [ ] **Aufsichtsbehörde** für die Berufsbezeichnung Physiotherapeutin – `impressum.html`
- [ ] **Umsatzsteuer**: Kleinunternehmerregelung § 19 UStG *oder* USt-IdNr. – `impressum.html`, `preise.html`
- [ ] **Hosting-Anbieter + AV-Vertrag** – `datenschutz.html`
- [ ] **Stand-Datum** der Datenschutzerklärung – `datenschutz.html`
- [ ] **Zahlungsarten und Stornofrist** – `preise.html`
- [ ] **Trageberatungs-Ausbildung** (Institut, Jahr) – `ueber-mich.html`
- [ ] **Nächste Haltestelle / Parken** – `kontakt.html`
- [ ] **Bildnachweise** – `impressum.html`

> Impressum und Datenschutzerklärung sind sorgfältig vorbereitete Vorlagen,
> **keine Rechtsberatung**. Bitte vor der Veröffentlichung prüfen lassen. Die
> rosa Hinweiskästen auf beiden Seiten anschließend aus dem HTML löschen.

### 3.2 Domain eintragen

Überall ist `https://www.joanna-lizardo.de` als Domain hinterlegt (canonical-Links,
Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`). Bei einer anderen Domain:

```bash
grep -rl 'www.joanna-lizardo.de' . --include='*.html' --include='*.xml' --include='*.txt' \
  | xargs sed -i 's|www\.joanna-lizardo\.de|neue-domain\.de|g'
```

Zusätzlich in `index.html` im JSON-LD `"streetAddress": "BITTE-ERGAENZEN"` ersetzen.

### 3.3 Fotos einsetzen

An vier Stellen stehen gestaltete Platzhalter („Foto folgt“). Im Quelltext sind
sie mit `<!-- TODO Foto: … -->` markiert.

| Ort | Format | Empfehlung |
|---|---|---|
| Startseite Hero | 4:5, ca. 900×1125 px | Joanna mit Trage, warm, hell |
| Startseite „Über mich“ | 4:5 | Portrait |
| `trageberatung.html` | 3:2 | Detail: Hände am Tragetuch, Trage |
| `ueber-mich.html` | 4:5, ca. 900×1125 px | Portrait |

Ersetze dazu den Block

```html
<div class="photo-ph"> … </div>
```

durch

```html
<img src="assets/img/portrait.jpg" alt="Joanna Lizardo, Physiotherapeutin und Trageberaterin" width="900" height="1125" loading="lazy" decoding="async">
```

(Beim Hero-Bild `loading="lazy"` weglassen – es ist oberhalb der Falz sichtbar.)
Bilder vorher auf WebP oder komprimiertes JPG bringen (Zielgröße < 250 kB).
**Wichtig:** Für Fotos, auf denen fremde Kinder oder Eltern zu sehen sind, eine
schriftliche Einwilligung einholen.

Auch `assets/img/og-image.png` (Vorschaubild für WhatsApp, Facebook & Co.) darf
gerne durch eine Version mit echtem Foto ersetzt werden – Format 1200×630 px.

### 3.4 Kontaktformular scharf schalten

Aktuell öffnet das Formular beim Absenden das E-Mail-Programm der Besucherin
(kein Server nötig, keine Datenübertragung an Dritte). Für echten Versand:

1. Bei einem Formulardienst anmelden (z. B. Formspree, Basin, oder ein
   PHP-Skript beim Hoster) und einen AV-Vertrag abschließen.
2. In `kontakt.html` am `<form>`-Element `data-mailto="…"` **entfernen** und
   stattdessen `action="…" method="post"` setzen.
3. Abschnitt 5.1 der Datenschutzerklärung entsprechend anpassen.

Das versteckte Feld `website` ist eine Honeypot-Falle gegen Spam – bitte stehen
lassen. Ein Formulardienst sollte Einsendungen mit ausgefülltem `website`-Feld
verwerfen.

---

## 4. Hosting

Die Seite besteht nur aus statischen Dateien und läuft praktisch überall:

- **GitHub Pages** – Repository-Einstellungen → Pages → Branch wählen. Für eine
  eigene Domain zusätzlich eine Datei `CNAME` mit der Domain anlegen.
- **Netlify / Cloudflare Pages / Vercel** – Ordner verbinden, kein Build-Befehl,
  Publish-Verzeichnis `/`.
- **Klassisches Webhosting** – alle Dateien per FTP ins Web-Verzeichnis kopieren.

HTTPS ist Pflicht (bei allen genannten Anbietern kostenlos enthalten).
Für die 404-Seite bei klassischem Hosting eine `.htaccess` anlegen:

```apache
ErrorDocument 404 /404.html
```

---

## 5. Nach dem Livegang – Sichtbarkeit

Der wichtigste Hebel für lokale Sichtbarkeit ist **nicht** die Website allein:

1. **Google Unternehmensprofil** anlegen (kostenlos, „Google Business Profile“).
   Kategorie z. B. „Beratungsdienst“ oder „Physiotherapeut“, Einzugsgebiet
   Stuttgart. Das entscheidet über die Sichtbarkeit in der Kartenansicht.
   Dieselben Angaben (Name, Adresse, Telefon) exakt so wie auf der Website
   verwenden – Google gleicht das ab.
2. **Google Search Console** einrichten und `sitemap.xml` einreichen.
3. **Bing Webmaster Tools** – geht in zwei Minuten mit, bringt zusätzliche Reichweite.
4. **Einträge** in Hebammen-Netzwerken, Eltern-Portalen und regionalen
   Verzeichnissen. Jeder Link von einer echten regionalen Seite hilft.
5. **Bewertungen** aktiv erbitten – nach jeder Beratung ein freundlicher Hinweis.
   Sobald es Rückmeldungen gibt, lohnt sich ein Testimonial-Abschnitt auf der
   Startseite (echte Zitate, mit Einverständnis, gerne nur mit Vornamen).

### Ausbaustufen mit gutem Aufwand-Nutzen-Verhältnis

- Ein **Blog- oder Ratgeberbereich** mit 4–6 Artikeln („Welche Trage für den
  Winter?“, „Anhock-Spreiz-Haltung einfach erklärt“) – bringt zusätzliche
  Suchanfragen und Vertrauen.
- Eine **Online-Terminbuchung** (z. B. Calendly, eTermin), verlinkt vom
  „Termin anfragen“-Button.
- Der Bereich **Physiotherapie** lässt sich später als eigene Unterseite
  ergänzen, falls Joanna Behandlungen anbietet – die Struktur ist darauf
  vorbereitet.

---

## 6. Technische Details

**SEO**
- eigene `<title>` und Meta-Description je Seite (Länge geprüft)
- `canonical`-Links, Open Graph und Twitter Cards
- strukturierte Daten (JSON-LD): `LocalBusiness`, `Person`, `Service`,
  `OfferCatalog`, `FAQPage`, `BreadcrumbList`
- `sitemap.xml` und `robots.txt`; Impressum/Datenschutz auf `noindex`
- sprechende Dateinamen, saubere Überschriftenhierarchie (genau eine H1 je Seite)

**Barrierefreiheit**
- Skip-Link, sichtbare Fokus-Rahmen, `aria-current` in der Navigation
- Formularfelder mit verknüpften Labels, Statusmeldung via `aria-live`
- ausreichende Farbkontraste, Beachtung von `prefers-reduced-motion`
- Bedienbarkeit per Tastatur inkl. mobilem Menü (Escape schließt)

**Performance**
- keine externen Requests, keine Web-Fonts (System-Schriften)
- ein CSS (~25 kB) und ein JS (~4 kB), Icons als Inline-SVG
- kein Layout-Sprung beim Laden

**Design-Anpassung**
Alle Farben, Abstände und Schriftgrößen stehen als Variablen ganz oben in
`assets/css/style.css` (Abschnitt „1 · Design-Tokens“). Eine Farbänderung dort
wirkt sich auf die gesamte Seite aus.

---

## 7. Inhaltliche Hinweise

- Die Preise (Trage-Check 30 €, Basisberatung 70 €/Std., Folgeberatung 30 €/Std.,
  je weitere 15 Minuten 10 €) sowie „Gut zu wissen“ stammen aus der Vorlage.
  Angepasst wurde der Ort: **Anfahrt außerhalb Stuttgart 0,60 €/km, Termine in
  Stuttgart-Sillenbuch und im Raum Stuttgart** – bitte prüfen, ob das so passt.
- Die Texte vermeiden bewusst Heilversprechen. Formulierungen wie „gilt als
  hüftfreundlich“ statt „ist gesund“ sind mit Blick auf das Heilmittelwerbegesetz
  gewählt. Bitte beim Umformulieren darauf achten.
- An zwei Stellen wird ausdrücklich darauf hingewiesen, dass die Trageberatung
  keine medizinische Behandlung ist (`trageberatung.html`, `faq.html`) – das
  schafft Vertrauen und grenzt sauber ab.
- Alle Texte duzen die Leserin, so wie in der Vorlage.
