// DEUTSCHE TEXTE
// File-O-Mat / Sprache: Deutsch

// Startseite
var TEXT_DESCRIPTION_TEXT = "Ein einfach zu bedienender Fragebogen, der hilft, Dateiformate auf ihre Eignung zur Langzeitverfügbarkeit zu evaluieren.";
var TEXT_FORMAT_LABEL = "Zu evaluierendes Dateiformat (z.B. PDF, TIFF, XML):";
var TEXT_FORMAT_PLACEHOLDER = "Formatname hier eingeben...";
var TEXT_BUTTON_START = "Start";

// Erklärungsseite
var TEXT_EXPLANATION_HEADING = "Hinweise zur Evaluierung";
// Erklärungstext als ein Block (HTML). Platzhalter, die beim Rendern ersetzt werden:
// {total} = Anzahl der Fragen, {categories} = HTML-Liste der Kriterien
var TEXT_EXPLANATION_BODY = `
<p>Es gibt insgesamt {total} Fragen, die dabei helfen, das Risiko einzuschätzen, dass ein Format in Zukunft nicht mehr nutzbar sein könnte. Die Fragen sind nach folgenden Kriterien gruppiert:</p>
{categories}
<p>Die meisten Fragen lassen sich mit „Ja” oder „Nein” beantworten. Die Antwort „Sonstige” kann gewählt werden, wenn „Ja” oder „Nein” nicht zutrifft, die Antwort nicht bekannt ist oder die Frage übersprungen werden soll.</p>
<p>Alle Antworten sind durch Punkte gewichtet. Die Auswertung summiert die Punkte je Kategorie. Eine niedrige Gesamtpunktzahl weist auf ein erhöhtes Risiko hin. Eine höhere Gesamtpunktzahl bedeutet hingegen ein geringeres Risiko und zeigt, dass ein Format eher für die Langzeitverfügbarkeit geeignet ist.</p>
<p>Um die Nachvollziehbarkeit der Beurteilung zu gewährleisten, kann zu jeder Antwort ein Kommentar oder eine kurze Begründung hinterlegt werden.</p>
<p>Die Auswertung bietet die Möglichkeit, die Antworten und Kommentare noch einmal anzupassen und kann in verschiedene Formate exportiert werden.</p>
<p>🚧 Dieses Tool befindet sich noch in der Testphase. Anregungen, technische Hinweise und inhaltliches Feedback bitte an <a href='mailto:christian.sievers@hbz-nrw.de?subject=File-O-Mat'>christian.sievers@hbz-nrw.de</a> 🚧</p>
`;
var TEXT_BUTTON_START_QUESTIONS = "Fragen starten";

// Fragen
var TEXT_QUESTION_LOADING = "Frage wird geladen...";
var TEXT_QUESTION_COUNTER = "Frage {x} von {y}";
var TEXT_CATEGORY_PREFIX = "Kategorie: ";
var TEXT_UNNAMED_FORMAT = "unbenanntes Format";
var TEXT_FORMAT_FALLBACK = "Dateiformat";
var TEXT_COMMENT_LABEL = "Kommentar (optional):";
var TEXT_COMMENT_PLACEHOLDER = "Kurze Begründung oder Anmerkung zur Antwort...";
var TEXT_COMMENT_PLACEHOLDER_SHORT = "Kommentar...";

// Auswertung
var TEXT_RESULTS_HEADING = "Auswertung nach Kriterien";
var TEXT_RESULTS_HEADING_FORMAT = "Auswertung zu: {name}";
var TEXT_RESULTS_TOTAL_LABEL = "Gesamtpunktzahl";
var TEXT_POINTS_UNIT = "Punkte";
var TEXT_RESULTS_DETAIL_SUMMARY = "Detaillierte Antwortübersicht";
var TEXT_TABLE_HEADER_CRITERION = "Kriterium";
var TEXT_TABLE_HEADER_QUESTION = "Frage";
var TEXT_TABLE_HEADER_ANSWER = "Antwort (Punkte)";
var TEXT_TABLE_HEADER_COMMENT = "Kommentar";
var TEXT_BUTTON_PRINT = "Als PDF / Drucken";
var TEXT_BUTTON_EXPORT = "Auswertung als HTML exportieren";

// Footer
var TEXT_FOOTER_IMPRINT = "Impressum";
var TEXT_FOOTER_PRIVACY = "Datenschutz";

// HTML-Export
var TEXT_EXPORT_TITLE = "Auswertung: {name}";
var TEXT_EXPORT_FOOTER = "Generiert mit <a href='https://www.lzv.nrw/file-o-mat/'>File-O-Mat</a> am {date}";
var TEXT_EXPORT_FILENAME_PREFIX = "Auswertung_";

// Sonstiges
var TEXT_LANGUAGE_SWITCH = "Sprache wechseln";
var TEXT_CSV_LOAD_ERROR = "Fehler: Die Fragen-Datei konnte nicht geladen werden. Bitte den Administrator informieren.";
