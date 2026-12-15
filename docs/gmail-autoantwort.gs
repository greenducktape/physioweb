/**
 * Automatische Eingangsbestätigung für Anfragen über lizardo-trageberatung.com
 *
 * Läuft in Joannas Google-Konto (script.google.com). Prüft jede Minute, ob
 * eine neue Formular-Mail von der Website angekommen ist, und schickt der
 * anfragenden Person eine kurze Bestätigung. Jede Anfrage wird danach mit
 * dem Label "Auto-Antwort gesendet" markiert, damit niemand doppelt Post bekommt.
 *
 * Einmalig: Funktion "einrichten" ausführen und Zugriff erlauben. Fertig.
 */

// ---- Einstellungen ---------------------------------------------------------

var BETREFFE = ['Terminanfrage Trageberatung', 'Anfrage Trageberatung'];
var LABEL = 'Auto-Antwort gesendet';
var ABSENDERNAME = 'Joanna Lizardo – Trageberatung';
var ANTWORT_AN = 'joanna@lizardo-trageberatung.com';

// Optional: Wenn in Gmail unter "Senden als" die Adresse
// joanna@lizardo-trageberatung.com eingerichtet ist, hier eintragen.
// Leer lassen = Versand von der Gmail-Adresse.
var ABSENDER_ALIAS = '';

var BETREFF_ANTWORT = 'Deine Anfrage bei Joanna Lizardo – Trageberatung';

var TEXT =
  'Hallo,\n\n' +
  'danke für deine Anfrage! Sie ist bei mir angekommen.\n\n' +
  'Ich melde mich innerhalb von zwei Werktagen bei dir, um den Termin ' +
  'abzustimmen. Verbindlich wird der Termin erst mit meiner Bestätigung.\n\n' +
  'Bei Fragen erreichst du mich unter 0157 30666158 oder per Antwort auf diese Mail.\n\n' +
  'Liebe Grüße\n' +
  'Joanna Lizardo\n' +
  'Physiotherapeutin B.Sc. und Trageberaterin\n' +
  'https://lizardo-trageberatung.com';

// ---- Ab hier nichts ändern -------------------------------------------------

/** Einmal ausführen: richtet die minütliche Prüfung ein. */
function einrichten() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'pruefen') { ScriptApp.deleteTrigger(t); }
  });
  ScriptApp.newTrigger('pruefen').timeBased().everyMinutes(1).create();
  holeLabel();
  pruefen();
}

/** Wird jede Minute automatisch aufgerufen. */
function pruefen() {
  var label = holeLabel();
  var betreffSuche = BETREFFE.map(function (b) { return 'subject:"' + b + '"'; }).join(' OR ');
  var suche = '(' + betreffSuche + ') newer_than:2d -label:"' + LABEL + '"';

  GmailApp.search(suche, 0, 20).forEach(function (thread) {
    var erste = thread.getMessages()[0];
    var betreff = erste.getSubject() || '';

    // Antworten im Verlauf ("Re: …") überspringen
    if (/^\s*(re|aw|wg|fwd?)\s*:/i.test(betreff)) { thread.addLabel(label); return; }

    var empfaenger = adresseFinden(erste);
    if (!empfaenger) { thread.addLabel(label); return; }

    var optionen = {
      name: ABSENDERNAME,
      replyTo: ANTWORT_AN,
      htmlBody: TEXT.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>')
    };
    if (ABSENDER_ALIAS) { optionen.from = ABSENDER_ALIAS; }

    GmailApp.sendEmail(empfaenger, BETREFF_ANTWORT, TEXT, optionen);
    thread.addLabel(label);
  });
}

/** Schickt die Bestätigung testweise an das eigene Postfach. */
function testMail() {
  var ich = Session.getActiveUser().getEmail();
  var optionen = { name: ABSENDERNAME, replyTo: ANTWORT_AN };
  if (ABSENDER_ALIAS) { optionen.from = ABSENDER_ALIAS; }
  GmailApp.sendEmail(ich, '[Test] ' + BETREFF_ANTWORT, TEXT, optionen);
}

function holeLabel() {
  return GmailApp.getUserLabelByName(LABEL) || GmailApp.createLabel(LABEL);
}

/** Adresse der anfragenden Person: zuerst "Antwort an", sonst Feld "email" im Text. */
function adresseFinden(nachricht) {
  var eigene = [ANTWORT_AN.toLowerCase(), Session.getActiveUser().getEmail().toLowerCase()];
  var kandidaten = [];

  var replyTo = nachricht.getReplyTo() || '';
  var m = replyTo.match(/[^\s<>"',;]+@[^\s<>"',;]+\.[a-z]{2,}/i);
  if (m) { kandidaten.push(m[0]); }

  var text = nachricht.getPlainBody() || '';
  var feld = text.match(/e-?mail\s*:?\s*\n?\s*([^\s<>"',;]+@[^\s<>"',;]+\.[a-z]{2,})/i);
  if (feld) { kandidaten.push(feld[1]); }

  for (var i = 0; i < kandidaten.length; i++) {
    var adr = kandidaten[i].toLowerCase();
    if (eigene.indexOf(adr) === -1 && adr.indexOf('web3forms') === -1) { return kandidaten[i]; }
  }
  return '';
}
