// DEUTSCHE TEXTE
// File-O-Mat / Sprache: Deutsch

// Startseite
var TEXT_DESCRIPTION_TEXT = "Ein einfach zu bedienender Fragebogen, der hilft, Dateiformate auf ihre Eignung zur Langzeitverfügbarkeit zu evaluieren.";
var TEXT_FORMAT_LABEL = "Zu evaluierendes Dateiformat (z.B. PDF, TIFF, XML):";
var TEXT_FORMAT_PLACEHOLDER = "Formatname hier eingeben...";
var TEXT_BUTTON_START = "Start";

// Erklärungsseite
var TEXT_EXPLANATION_HEADING = "Hinweise zur Benutzung";
// Erklärungstext als ein Block (HTML). Platzhalter, die beim Rendern ersetzt werden:
// {total} = Anzahl der Fragen, {categories} = HTML-Liste der Kriterien
var TEXT_EXPLANATION_BODY = `
<p>Es gibt insgesamt {total} Fragen, die dabei helfen, das Risiko einzuschätzen, dass ein Format in Zukunft nicht mehr nutzbar sein könnte. Die Fragen sind nach folgenden Kriterien gruppiert:</p>
{categories}
<p>Die meisten Fragen lassen sich mit „Ja” oder „Nein” beantworten. Die Antwort „Sonstige” sollte gewählt werden, wenn „Ja” oder „Nein” nicht zutrifft, die Antwort nicht bekannt ist oder die Frage übersprungen werden soll.</p>
<p>Alle Antworten sind durch Punkte gewichtet. Die Auswertung summiert die Punkte je Kategorie. Eine niedrige Gesamtpunktzahl weist auf ein erhöhtes Risiko hin. Eine höhere Gesamtpunktzahl bedeutet hingegen ein geringeres Risiko und zeigt, dass ein Format eher für die Langzeitverfügbarkeit geeignet ist.</p>
<p>Um die Nachvollziehbarkeit der Beurteilung zu gewährleisten, kann zu jeder Antwort ein Kommentar oder eine kurze Begründung hinterlegt werden.</p>
<p>Die Auswertung bietet die Möglichkeit, die Antworten und Kommentare noch einmal anzupassen und kann in verschiedene Formate exportiert werden.</p>
<p>🚧 Dieses Tool befindet sich noch in der Testphase. Anregungen, technische Hinweise und fachliches Feedback bitte an <a href='mailto:christian.sievers@hbz-nrw.de?subject=File-O-Mat'>christian.sievers@hbz-nrw.de</a> 🚧</p>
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

// Info-Modal (über den Info-Button im Header)
var TEXT_INFO_MODAL_HEADING = "Über File-O-Mat";
// Informationstext als ein Block (HTML)
var TEXT_INFO_MODAL_BODY = `
<p dir="auto">Der File-O-Mat ist ein einfach zu bedienender Fragebogen, der es erlaubt, Dateiformate auf ihre Eignung zur Langzeitverfügbarkeit zu evaluieren. Das Ergebnis ist eine nach Kriterien aufgeschlüsselte Risikoanalyse.</p>
<p dir="auto">Das Tool wurde <strong>basierend auf</strong> dem <a href="https://git.slub-dresden.de/digital-preservation/judge_fileformats" class="external-link" rel="noopener nofollow" aria-label="https://git.slub-dresden.de/digital-preservation/judge_fileformats" data-tooltip-position="top" target="_blank">judge_fileformats</a>-Skripts der <strong>SLUB Dresden</strong> entwickelt, das wiederum auf dem Entwurf der <a href="https://github.com/usnationalarchives/digital-preservation/tree/master/Digital_Preservation_Risk_Matrix" class="external-link" rel="noopener nofollow" aria-label="https://github.com/usnationalarchives/digital-preservation/tree/master/Digital_Preservation_Risk_Matrix" data-tooltip-position="top" target="_blank"> Digital Preservation Risk Matrix</a> der <strong>US National Archives</strong> basiert. Im Vergleich zu diesen ist die Anzahl der Fragen verringert und es wird weniger Fachkenntnis vorausgesetzt. Die Umsetzung im Browser ermöglicht einen niedrigschwelligen Zugang. Kontextuelle Erklärungen sowie vorgefertigte, auf das jeweilige Dateiformat angepasste Suchanfragen helfen dabei, die benötigten Informationen gezielt zu recherchieren.</p>
<p dir="auto"><strong>Zielgruppe</strong> sind wissenschaftlich Forschende und FDM-Personal, die bei der Wahl eines geeigneten Dateiformats unterstützt werden sollen. </p>
<p dir="auto">Die <strong>Bewertung der Kriterien</strong> erfolgt nach einem Punktesystem. Die Auswertung summiert die Punkte je Kategorie. Eine niedrige Gesamtpunktzahl weist auf ein erhöhtes Risiko hin. Eine höhere Gesamtpunktzahl bedeutet hingegen ein geringeres Risiko und zeigt, dass ein Format eher für die Langzeitverfügbarkeit geeignet ist. Die Gewichtungen der Antworten spiegeln die redaktionelle Entscheidung des Teams der <a href="https://www.lzv.nrw/" class="external-link" rel="noopener nofollow" aria-label="https://www.lzv.nrw/" data-tooltip-position="top" target="_blank">Landesinitiative LZV.nrw</a> wider. </p>
<p dir="auto">Im <strong>Zweifelsfall</strong> oder bei zusammengesetzten Dateiformaten, wie z. B. multimedialen Containerformaten, sollte die Antwort „Sonstige”, bzw. die pessimistische Variante gewählt werden. Dies ist dem Umstand geschuldet, dass es sinniger ist ein Risiko zu über- statt zu unterschätzen.</p>
<p dir="auto">Um die Nachvollziehbarkeit der Beurteilung zu gewährleisten, kann zu jeder Antwort ein <strong>Kommentar</strong> oder eine kurze Begründung hinterlegt werden.</p>
<p dir="auto">Die <strong>Auswertung</strong> bietet die Möglichkeit, die Antworten noch einmal anzupassen. Sie kann als PDF gedruckt oder als HTML-Datei exportiert werden, sodass sich verschiedene Dateiformate vergleichen lassen, und die Gründe für die Entscheidung für oder wider ein Format dokumentiert werden können.</p>
<p dir="auto">Ein <strong>Hinweis</strong> zur Nutzung von Google: Die KI-Zusammenfassungen sollten nicht vorbehaltslos akzeptiert werden. Hier liegt es in der Verantwortung des Nutzenden, die Suchergebnisse kritisch zu beurteilen und das zur Beantwortung der Frage Wesentliche zu identifizieren. Wie immer gilt es, die Originalquellen zu prüfen.</p>
<p dir="auto">Sämtliche Eingaben werden ausschließlich lokal im Browser der Nutzenden verarbeitet, und es findet keine Datenverarbeitung auf einem Server statt. Der <a href="https://github.com/lzv-nrw/File-O-Mat" class="external-link" rel="noopener nofollow" aria-label="https://github.com/lzv-nrw/File-O-Mat" data-tooltip-position="top" target="_blank">Quellcode</a> des Tools ist bewusst einfach und frei von komplexen Abhängigkeiten gehalten. Er ist frei verfügbar und über ein einfaches Editieren der Tabelle ist es ein Leichtes, das Tool auf eigene Bedürfnisse anzupassen.</p>
<hr>
<p dir="auto"><strong>Weiterführende Informationen zur Langzeitstabilität von Dateiformaten</strong> </p>
<p dir="auto"><strong>nestor-Kompetenznetzwerk für digitale Langzeitarchivierung</strong><br>
<a href="https://www.langzeitarchivierung.de/Webs/nestor/DE/Publikationen/publikationen_node.html" class="external-link" rel="noopener nofollow" aria-label="https://www.langzeitarchivierung.de/Webs/nestor/DE/Publikationen/publikationen_node.html" data-tooltip-position="top" target="_blank">nestor</a> bündelt deutschlandweit Wissen zum Thema Langzeitverfügbarkeit und veröffentlicht Ratgeber und Hinweise.</p>
<p dir="auto"><strong>Langzeitstabile Dateiformate nach Einschätzung der LZV.nrw</strong><br>
In der interaktiven Tabelle der Landesinitiative LZV.nrw findet sich eine Übersicht zu <a href="https://www.lzv.nrw/dateiformate/" class="external-link" rel="noopener nofollow" aria-label="https://www.lzv.nrw/dateiformate/" data-tooltip-position="top" target="_blank">gängigen Dateiformaten und deren Langzeitstabilität</a>.</p>
<p dir="auto"><strong>Internationale Einschätzungen zur Langzeitstabilität</strong><br>
Die Übersicht <a href="https://docs.google.com/spreadsheets/d/1XjEjFBCGF3N1spNZc1y0DG8_Uyw18uG2j8V2bsQdYjk" class="external-link" rel="noopener nofollow" aria-label="https://docs.google.com/spreadsheets/d/1XjEjFBCGF3N1spNZc1y0DG8_Uyw18uG2j8V2bsQdYjk" data-tooltip-position="top" target="_blank">International Comparison of Recommended File Formats</a>, erstellt von der Open Preservation Foundation, zeigt im Detail, wie die Langzeitstabilität unterschiedlicher Dateiformate von wichtigen internationalen Archiven und Institutionen eingeschätzt wird.</p>
<p dir="auto"><strong>Katalog archivischer Dateiformate</strong><br>
Die <a href="https://kost-ceco.ch/cms/kad_main_de.html" class="external-link" rel="noopener nofollow" aria-label="https://kost-ceco.ch/cms/kad_main_de.html" data-tooltip-position="top" target="_blank">Koordinationsstelle für die dauerhafte Archivierung elektronischer Unterlagen</a> (KOST) gibt Empfehlungen für archivtaugliche Dateiformate.</p>
<p dir="auto"><strong>Informationen zu Dateiformaten bei IANUS</strong><br>
Die Seiten von <a href="https://ianus-fdz.de/it-empfehlungen/dateiformate/index/" class="external-link" rel="noopener nofollow" aria-label="https://ianus-fdz.de/it-empfehlungen/dateiformate/index/" data-tooltip-position="top" target="_blank">IANUS</a> bieten detaillierte Informationen über die Eigenheiten verschiedener Dateiformate und deren Langzeitstabilität.</p>
`;
var TEXT_INFO_MODAL_CLOSE = "Schließen";
