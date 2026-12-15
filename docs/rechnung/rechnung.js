/*
 * Rechnungsgenerator – Joanna Lizardo, Trageberatung
 * Aufruf:  node docs/rechnung/rechnung.js <daten.json> <ausgabe.pdf>
 * Braucht Playwright (Chromium) zum Erzeugen der PDF.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ABSENDER = {
  name: 'Joanna Lizardo',
  zusatz: 'Trageberatung · Physiotherapeutin B.Sc.',
  strasse: 'Oelschlägerstr. 13',
  ort: '70619 Stuttgart',
  telefon: '0157 30666158',
  email: 'joanna@lizardo-trageberatung.com',
  web: 'lizardo-trageberatung.com'
};

const eur = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const runde = (n) => Math.round(n * 100) / 100;

function html(d, fontDir) {
  const zeilen = d.positionen.map((p, i) => {
    const gesamt = runde(p.menge * p.einzelpreis);
    return { ...p, nr: i + 1, gesamt };
  });
  const zwischensumme = runde(zeilen.reduce((s, z) => s + z.gesamt, 0));
  const rabatt = d.rabatt ? runde(zwischensumme * d.rabatt.prozent / 100) : 0;
  const summe = runde(zwischensumme - rabatt);
  const f = (n) => 'file://' + path.join(fontDir, n);
  const fehlt = (v, label) => v ? esc(v) : `<span class="fehlt">${label}</span>`;

  return `<!doctype html><html lang="de"><head><meta charset="utf-8">
<style>
@font-face{font-family:IS;src:url(${f('instrument-sans-latin.woff2')}) format('woff2');font-weight:400 700}
@font-face{font-family:IS;src:url(${f('instrument-sans-latin-ext.woff2')}) format('woff2');font-weight:400 700;unicode-range:U+0100-024F}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:IS,Helvetica,Arial,sans-serif;color:#111;font-size:10pt;line-height:1.45}
.seite{width:210mm;min-height:297mm;padding:18mm 20mm 16mm 25mm;position:relative}
.band{position:absolute;left:0;top:0;width:6mm;height:100%;background:#a370fc}
.kopf{display:flex;justify-content:space-between;align-items:flex-start}
.marke b{display:block;font-size:17pt;letter-spacing:-.01em}
.marke span{color:#7b45e0;font-size:9.5pt}
.kontakt{text-align:right;font-size:8.5pt;color:#444;line-height:1.5}
.absenderzeile{margin-top:22mm;font-size:7.5pt;color:#666;border-bottom:.3mm solid #bbb;display:inline-block;padding-bottom:1mm}
.empf{margin-top:3mm;font-size:10.5pt;line-height:1.5;min-height:28mm}
.meta{display:flex;justify-content:space-between;align-items:flex-end;margin-top:8mm}
h1{font-size:20pt;margin:0;letter-spacing:-.01em}
table.daten{border-collapse:collapse;font-size:9pt}
table.daten td{padding:.6mm 0 .6mm 6mm}
table.daten td:first-child{color:#666;padding-left:0}
table.daten td:last-child{text-align:right;font-weight:600}
.anrede{margin-top:9mm}
table.pos{width:100%;border-collapse:collapse;margin-top:6mm}
table.pos th{background:#a370fc;color:#fff;text-align:left;font-weight:600;font-size:8.5pt;padding:2.4mm 3mm;text-transform:uppercase;letter-spacing:.04em}
table.pos td{padding:3mm;border-bottom:.3mm solid #ddd;vertical-align:top}
table.pos .r{text-align:right;white-space:nowrap}
.besch b{display:block}
.besch small{color:#555;font-size:8.5pt;white-space:pre-line}
table.summen{margin-left:auto;margin-top:3mm;border-collapse:collapse;min-width:80mm}
table.summen td{padding:1.6mm 3mm}
table.summen td:last-child{text-align:right;white-space:nowrap}
table.summen .rabatt td{color:#7b45e0}
table.summen .gesamt td{border-top:.6mm solid #111;font-weight:700;font-size:12pt;padding-top:2.4mm}
.hinweis{margin-top:7mm;padding:3.5mm 4mm;background:#ede2ff;font-size:9pt}
.zahlung{margin-top:6mm;display:grid;grid-template-columns:1fr 1fr;gap:6mm;font-size:9pt}
.zahlung h3{font-size:8.5pt;text-transform:uppercase;letter-spacing:.06em;color:#7b45e0;margin:0 0 1.5mm}
.gruss{margin-top:8mm}
.fuss{position:absolute;left:25mm;right:20mm;bottom:12mm;border-top:.3mm solid #ccc;padding-top:2.5mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#666}
.fehlt{background:#fff3a8;outline:.3mm dashed #b59b00;padding:0 1mm}
</style></head><body><div class="seite"><div class="band"></div>
<div class="kopf">
  <div class="marke"><b>${esc(ABSENDER.name)}</b><span>${esc(ABSENDER.zusatz)}</span></div>
  <div class="kontakt">${esc(ABSENDER.strasse)}<br>${esc(ABSENDER.ort)}<br>${esc(ABSENDER.telefon)}<br>${esc(ABSENDER.email)}<br>${esc(ABSENDER.web)}</div>
</div>
<div class="absenderzeile">${esc(ABSENDER.name)} · ${esc(ABSENDER.strasse)} · ${esc(ABSENDER.ort)}</div>
<div class="empf">${esc(d.empfaenger.name)}<br>${esc(d.empfaenger.strasse)}<br>${esc(d.empfaenger.plz_ort)}</div>
<div class="meta">
  <h1>Rechnung</h1>
  <table class="daten">
    <tr><td>Rechnungsnummer</td><td>${esc(d.nummer)}</td></tr>
    <tr><td>Rechnungsdatum</td><td>${esc(d.datum)}</td></tr>
    <tr><td>Leistungsdatum</td><td>${esc(d.leistungsdatum)}</td></tr>
    ${d.steuernummer ? `<tr><td>Steuernummer</td><td>${esc(d.steuernummer)}</td></tr>` : ''}
  </table>
</div>
<p class="anrede">${esc(d.anrede || 'Vielen Dank für dein Vertrauen. Für meine Leistung berechne ich:')}</p>
<table class="pos">
  <thead><tr><th style="width:8mm">Pos.</th><th>Leistung</th><th class="r">Menge</th><th class="r">Einzelpreis</th><th class="r">Betrag</th></tr></thead>
  <tbody>${zeilen.map(z => `<tr><td>${z.nr}</td><td class="besch"><b>${esc(z.titel)}</b>${z.details ? `<small>${esc(z.details)}</small>` : ''}</td><td class="r">${esc(z.menge_label || z.menge)}</td><td class="r">${eur(z.einzelpreis)}</td><td class="r">${eur(z.gesamt)}</td></tr>`).join('')}</tbody>
</table>
<table class="summen">
  ${rabatt ? `<tr><td>Zwischensumme</td><td>${eur(zwischensumme)}</td></tr>
  <tr class="rabatt"><td>${esc(d.rabatt.bezeichnung)} (${d.rabatt.prozent} %)</td><td>− ${eur(rabatt)}</td></tr>` : ''}
  <tr class="gesamt"><td>Rechnungsbetrag</td><td>${eur(summe)}</td></tr>
</table>
<div class="hinweis">Steuerbefreiung für Kleinunternehmer gemäß § 19 UStG – es wird keine Umsatzsteuer berechnet.</div>
<div class="zahlung">
  <div><h3>Zahlung</h3>Bitte überweise den Betrag bis zum <b>${esc(d.faellig)}</b> unter Angabe der Rechnungsnummer <b>${esc(d.nummer)}</b> – per Überweisung oder PayPal.</div>
  <div><h3>Bankverbindung</h3>Kontoinhaberin: ${esc(ABSENDER.name)}<br>IBAN: ${fehlt(d.iban, 'IBAN eintragen')}<br>${d.bank ? 'Bank: ' + esc(d.bank) + '<br>' : ''}PayPal: ${fehlt(d.paypal, 'PayPal-Adresse eintragen')}</div>
</div>
<p class="gruss">Liebe Grüße<br>Joanna Lizardo</p>
<div class="fuss"><span>${esc(ABSENDER.name)} · ${esc(ABSENDER.zusatz)}</span><span>${esc(ABSENDER.web)}</span></div>
</div></body></html>`;
}

(async () => {
  const [, , eingabe, ausgabe] = process.argv;
  if (!eingabe || !ausgabe) { console.error('Aufruf: node rechnung.js <daten.json> <ausgabe.pdf>'); process.exit(1); }
  const d = JSON.parse(fs.readFileSync(eingabe, 'utf8'));
  const fontDir = path.resolve(__dirname, '../../assets/fonts');
  const inhalt = html(d, fontDir);
  const tmp = path.join(path.dirname(path.resolve(ausgabe)), '.rechnung-tmp.html');
  fs.writeFileSync(tmp, inhalt);
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await browser.newPage();
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: ausgabe, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  fs.unlinkSync(tmp);
  console.log('PDF erstellt:', ausgabe);
})();
