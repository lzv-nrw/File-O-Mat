// OUTPUT.JS based on http://www.mat-o-wahl.de
// Output of information / Ausgabe der Informationen
// License: GPL 3
// Mathias Steudtner http://www.medienvilla.com
// Modified for / Angepasst für
// File-O-Mat / Evaluate File Formats
// https://hbz-nrw.de/ https://www.lzv.nrw/
// Christian Sievers


var arCategoryExplanations = new Array(); // Globales Array für Kriterien-Erklärungen
var arExplanations = new Array();         // Globales Array für Frage-Erklärungen

// Kopfzeile-Spalte normalisieren: Kleinschreibung + Umlaute vereinheitlichen
function fnNormalizeHeader(value) {
	var s = (value || "").trim().toLowerCase();
	return s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
}

// Anzeigetext einer Antwort in der aktuellen Sprache (Rückfall auf die andere Sprache, falls die Zelle leer ist)
function fnAnswerText(answer) {
	if (!answer) return "";
	var primary = (language === "de") ? answer.textDeu : answer.textEng;
	var secondary = (language === "de") ? answer.textEng : answer.textDeu;
	if (primary && primary.trim() !== "") return primary;
	if (secondary && secondary.trim() !== "") return secondary;
	return "";
}

function fnTransformCsvToArray(csvData) {
	var lines = $.csv.toArrays(csvData, {separator: ';'});
	arCategories = [];
	arCategoryExplanations = [];
	arQuestionsLong = [];
	arExplanations = [];
	arAnswers = [];
	
	// Spaltenpositionen anhand der Kopfzeile bestimmen (sprachabhängig:
	// "de" => Spalten *_deu, sonst Spalten *_eng mit Rückfall auf Deutsch)
	var suffix = (language === "de") ? "deu" : "eng";
	var header = [];
	if (lines.length > 0) {
		for (var h = 0; h < lines[0].length; h++) {
			header.push(fnNormalizeHeader(lines[0][h]));
		}
	}
	function findCol(name) {
		return header.indexOf(name);
	}
	
	var colCrit = findCol("kriterium_" + suffix);
	var colCritFallback = findCol("kriterium_deu");
	var colQuestion = findCol("frage_" + suffix);
	var colQuestionFallback = findCol("frage_deu");
	// "Erklärung" ohne Umlaut kann "Erklaerung" (ae) oder "Erklarung" (a) heißen:
	// beide Schreibweisen abfragen
	var colExpl = findCol("erklaerung_" + suffix);
	if (colExpl === -1) colExpl = findCol("erklarung_" + suffix);
	var colExplFallback = findCol("erklaerung_deu");
	if (colExplFallback === -1) colExplFallback = findCol("erklarung_deu");
	
	// Antwortspalten (zweisprachig: AntwortN_deu / AntwortN_eng) plus Gewichtungen (sprachunabhängig: Gewichtung_N)
	var answerCols = [];
	for (var n = 1; n <= 5; n++) {
		var aIdxDeu = findCol("antwort" + n + "_deu");
		var aIdxEng = findCol("antwort" + n + "_eng");
		var wIdx = findCol("gewichtung_" + n);
		if ((aIdxDeu !== -1 || aIdxEng !== -1) && wIdx !== -1) {
			answerCols.push({ textDeu: aIdxDeu, textEng: aIdxEng, weight: wIdx });
		}
	}
	
	// Helfer: Zellenwert oder Fallback-Zelle (bei leerer Übersetzung)
	function cell(row, idx, fallbackIdx) {
		if (idx !== -1 && row[idx] && row[idx].trim() !== "") return row[idx].trim();
		if (fallbackIdx !== -1 && row[fallbackIdx] && row[fallbackIdx].trim() !== "") return row[fallbackIdx].trim();
		return "";
	}
	
	for (var i = 1; i < lines.length; i++) {
		var row = lines[i];
		if (!row || row.length < 4) continue;
		
		var crit = cell(row, colCrit, colCritFallback);
		if (crit === "") continue;
		
		arCategories.push(crit);
		arCategoryExplanations.push("");
		arQuestionsLong.push(cell(row, colQuestion, colQuestionFallback));
		arExplanations.push(cell(row, colExpl, colExplFallback));
		
		var currentAnswers = [];
		for (var j = 0; j < answerCols.length; j++) {
			var textDeu = cell(row, answerCols[j].textDeu, -1);
			var textEng = cell(row, answerCols[j].textEng, answerCols[j].textDeu); // leere engl. Zelle => Deutsche
			if (textDeu !== "" || textEng !== "") {
				currentAnswers.push({
					textDeu: textDeu,
					textEng: textEng,
					weight: parseInt(row[answerCols[j].weight]) || 0
				});
			}
		}
		arAnswers.push(currentAnswers);
	}
	totalQuestions = arAnswers.length;
}

function fnStart() {
	$("#sectionExplanationPage").hide();
	$("#sectionShowQuestions").hide();
	$("#sectionVotingButtons").hide();
	$("#sectionResults").hide();
	
	fnReadCsv("data/File-O-Mat.csv", function(csvData) {
        fnTransformCsvToArray(csvData);
        
        // 1. Eindeutige Kriterien filtern
        var uniqueCategories = [];
        for (var i = 0; i < arCategories.length; i++) {
            if (uniqueCategories.indexOf(arCategories[i]) === -1 && arCategories[i].trim() !== "") {
                uniqueCategories.push(arCategories[i]);
            }
        }
        
        // 2. Erklärungstext aufbauen (Texte aus i18n/i18n_<sprache>.js)
        var htmlContent = "<p>" + fnTranslate(TEXT_EXPLANATION_INTRO, { total: totalQuestions }) + "</p>";
        htmlContent += "<ul class='text-left'>";
        for (var j = 0; j < uniqueCategories.length; j++) {
            htmlContent += "<li>" + uniqueCategories[j] + "</li>";
        }
        htmlContent += "</ul>";
        htmlContent += "<p>" + TEXT_EXPLANATION_ANSWERS + "</p><p>" + TEXT_EXPLANATION_WEIGHTS + "</p><p>" + TEXT_EXPLANATION_COMMENTS + "</p><p>" + TEXT_EXPLANATION_EXPORT + "</p><p>" + TEXT_EXPLANATION_TESTING + "</p>";
        
        // 3. Text einfügen
        $("#descriptionExplanation").empty().append(htmlContent);

        // 4. Radikaler CSS-Fix: Erzwingt die Aufhebung aller Höhenbegrenzungen bei allen Boxen
        $("<style>")
            .html("#descriptionExplanation, #sectionDescription, #sectionExplanationPage, main, .theme-showcase, .row, .col { overflow: visible !important; height: auto !important; max-height: none !important; }")
            .appendTo("head");
    });
}

// Wenn auf Startseite auf "Start" geklickt wird
function fnHideWelcomeMessage() { 
	selectedFormatName = $("#formatNote").val().trim();
	if (selectedFormatName === "") {
		selectedFormatName = TEXT_UNNAMED_FORMAT;
	}
	
	$('#sectionDescription').hide().empty(); // Versteckt Startseite
	$('#sectionExplanationPage').fadeIn(300); // Zeigt die neue Erklärungsseite
}

// Wenn auf der Erklärungsseite auf "Fragen starten" geklickt wird
function fnStartQuestions() {
	$('#sectionExplanationPage').hide().empty(); // Versteckt Erklärungsseite
	fnShowQuestionNumber(-1); // Startet die eigentlichen Fragen
}

function fnShowQuestionNumber(questionNumber) {
	questionNumber++;
	
	if (questionNumber < totalQuestions) {
		activeQuestion = questionNumber; 
		
		$("#sectionShowQuestions").fadeOut(300).hide();		
        
		// 1. FRAGEN-ZÄHLER (Frage {x} von {y})
		$("#showQuestionsCounter").text(fnTranslate(TEXT_QUESTION_COUNTER, { x: questionNumber + 1, y: totalQuestions }));

		// 2. KATEGORIE (Kategorie: {Kategorie})
		$("#showQuestionsCategory").text(TEXT_CATEGORY_PREFIX + arCategories[questionNumber]);

		// 3. EIGENTLICHE FRAGE ({Frage})
        $("#showQuestionsQuestion").empty().html(fnFormatText(arQuestionsLong[questionNumber]));			
		
		// 4. ERKLÄRUNG ZUR FRAGE (falls vorhanden)
		if (arExplanations[questionNumber] && arExplanations[questionNumber] !== "") {
			let formattedExpl = fnFormatText(arExplanations[questionNumber]);
			$("#showQuestionsExplanation").empty().html(formattedExpl).show();
		} else {
			$("#showQuestionsExplanation").empty().hide();
		}

		$("#sectionShowQuestions").fadeIn(300);
		$("#sectionVotingButtons").fadeOut(300).hide();
        
        // Altes Kommentarfeld entfernen, falls noch vorhanden
        $("#sectionCommentBox").remove();

        // Dynamische Buttons für diese Frage generieren
        $("#dynamicVotingButtons").empty();
        let currentAnswers = arAnswers[questionNumber];
        
        for(let i=0; i < currentAnswers.length; i++) {
            let btnCol = $("<div class='col mt-2'></div>");
            let btn = $("<button type='button' class='btn btn-primary btn-lg btn-block'></button>")
                .text(fnAnswerText(currentAnswers[i]))
                .click(function() {
                    // Kommentar direkt aus dem Textfeld auslesen (falls bereits was eingetippt wurde)
                    let commentVal = $("#questionComment").length ? $("#questionComment").val() : (arPersonalPositions[questionNumber] ? arPersonalPositions[questionNumber].comment : "");
                    
                    arPersonalPositions[questionNumber] = { 
                        idx: i,
                        text: fnAnswerText(currentAnswers[i]), 
                        weight: currentAnswers[i].weight,
                        comment: commentVal
                    };
                    fnShowQuestionNumber(questionNumber);
                });
            btnCol.append(btn);
            $("#dynamicVotingButtons").append(btnCol);
        }

        // Kommentar-Eingabefeld zwischen Frage-Box und Antwort-Buttons einfügen
        let currentComment = (arPersonalPositions[questionNumber] && arPersonalPositions[questionNumber].comment) ? arPersonalPositions[questionNumber].comment : "";
        let commentDiv = $("<div class='row mt-2 mb-3' id='sectionCommentBox'></div>");
        let commentCol = $("<div class='col'></div>");
        let commentGroup = $("<div class='form-group mb-0'></div>");
        commentGroup.append("<label for='questionComment'>" + TEXT_COMMENT_LABEL + "</label>");
        
        let commentInput = $("<textarea class='form-control' id='questionComment' rows='2'></textarea>")
            .attr("placeholder", TEXT_COMMENT_PLACEHOLDER)
            .val(currentComment)
            .on('input', function() {
                if (!arPersonalPositions[questionNumber]) {
                    arPersonalPositions[questionNumber] = { text: "", weight: 0, comment: "" };
                }
                arPersonalPositions[questionNumber].comment = $(this).val();
            });

        commentGroup.append(commentInput);
        commentCol.append(commentGroup);
        commentDiv.append(commentCol);
        $("#sectionVotingButtons").before(commentDiv);

		$("#sectionVotingButtons").fadeIn(300);

	} else {
		let resultsObj = fnEvaluation();
		fnEvaluationCategories(resultsObj);
	} 
}

// AUSWERTUNG
function fnEvaluationCategories(resultsObj) {
	// Prüfen, ob das <details>-Element aktuell geöffnet ist
	var isDetailedOpen = $("#resultsDetailed details").prop("open");
	$("#resultsShort").empty();
	$("#resultsTotal").empty(); // Neu: Gesamt-Container leeren
	$("#resultsDetailed").empty();

	$("#resultsHeading").empty().append("<h2>" + fnTranslate(TEXT_RESULTS_HEADING_FORMAT, { name: selectedFormatName }) + "</h2>").fadeIn(500);

	var tableContent = "<div class='row' role='table'><div class='col'>";
	
	// Variablen für die Gesamtsummen vorbereiten
	var totalMax = 0;
	var totalAchieved = 0;

for (const cat in resultsObj.max) {
    let maxPoints = resultsObj.max[cat];
    let achievedPoints = resultsObj.scores[cat];
    let percent = fnPercentage(achievedPoints, maxPoints);
    let barClass = fnBarImage(percent);

    // Gesamtsummen aufaddieren
    totalMax += maxPoints;
    totalAchieved += achievedPoints;

    tableContent += "<div class='border rounded mb-1' role='row'>";
    tableContent += "<div class='row align-items-center' style='min-height: 40px;'>";
    
    tableContent += "<div class='col col-12 col-md-4 pl-4' role='cell'>";
    tableContent += cat;
    tableContent += "</div>";

    tableContent += "<div class='col col-12 col-md-8 ' role='cell'>";
    tableContent += "<div class='progress' style='height: 30px; position: relative;'>";
    
    var textToShow = percent + "% (" + achievedPoints + " / " + maxPoints + " " + TEXT_POINTS_UNIT + ")";
    
    // Bei 0% wird die Breite auf 0.3% und bg-danger gesetzt, ansonsten ist das visuell nicht deutlich genug 
    if (percent === 0) {
        tableContent += "<div class='progress-bar bg-danger' role='progressbar' style='width: 0.3%;' aria-valuenow='0' aria-valuemin='0' aria-valuemax='100'></div>";
    } else {
        tableContent += "<div class='progress-bar " + barClass + "' role='progressbar' style='width:"+percent+"%;' aria-valuenow='"+percent+"' aria-valuemin='0' aria-valuemax='100'></div>";
    }
    
    tableContent += "<div class='w-100 position-absolute text-center' style='line-height: 30px; pointer-events: none; font-size: 1rem; font-weight: normal;'>" + textToShow + "</div>";
    
    tableContent += "</div></div>";
    tableContent += "</div></div>";
}

	tableContent += "</div></div>";
	$("#resultsShort").append(tableContent);

	// GESAMTPUNKTZAHL GENERIEREN
    var totalPercent = fnPercentage(totalAchieved, totalMax);
    var totalTextToShow = totalPercent + "% (" + totalAchieved + " / " + totalMax + " " + TEXT_POINTS_UNIT + ")";

	var totalContent = "<div class='border rounded p-4 shadow-sm' role='row'>";
	totalContent += "<div class='row align-items-center'>";
	
	totalContent += "<div class='col col-12 col-md-4' role='cell'>";
	totalContent += "<p class='mb-0'>" + TEXT_RESULTS_TOTAL_LABEL + "</p>";
	totalContent += "</div>";


    // Gesamtpunktzahl ohne progress bar
	totalContent += "<div class='col col-12 col-md-8 text-center mb-0' role='cell'>";
	totalContent += totalTextToShow;
	totalContent += "</div>";
	totalContent += "</div></div>";

	$("#resultsTotal").append(totalContent).show();

	// DETAILLIERTE ANTWORTÜBERSICHT (Einklappbar via <details> & <summary>)
    var openAttr = isDetailedOpen ? " open" : "";
	var detailedContent = "<details class='mt-4'" + openAttr + ">";
	detailedContent += "<summary class='' style='cursor: pointer; user-select: none;'>" + TEXT_RESULTS_DETAIL_SUMMARY + "</summary>";
	detailedContent += "<div class='table-responsive mt-3'>";
	detailedContent += "<table class='table table-bordered'>";
	// Spalte "Punkte" entfernt, Breiten für Kriterium, Frage, Antwort und Kommentar angepasst:
	detailedContent += "<thead class='thead-light'><tr><th style='width: 15%;'>" + TEXT_TABLE_HEADER_CRITERION + "</th><th style='width: 35%;'>" + TEXT_TABLE_HEADER_QUESTION + "</th><th style='width: 20%;'>" + TEXT_TABLE_HEADER_ANSWER + "</th><th style='width: 30%;'>" + TEXT_TABLE_HEADER_COMMENT + "</th></tr></thead>";
	detailedContent += "<tbody id='detailedTableBody'></tbody></table></div>";
	detailedContent += "</details>";

	$("#resultsDetailed").append(detailedContent);


for (let i = 0; i < totalQuestions; i++) {
		let cat = arCategories[i];
		let question = arQuestionsLong[i];
		let currentAnswerText = arPersonalPositions[i] ? arPersonalPositions[i].text : "";
		let currentAnswerIdx = (arPersonalPositions[i] && arPersonalPositions[i].idx !== undefined) ? arPersonalPositions[i].idx : -1;
		let answerWeight = arPersonalPositions[i] ? arPersonalPositions[i].weight : 0;
		let currentComment = arPersonalPositions[i] && arPersonalPositions[i].comment ? arPersonalPositions[i].comment : "";

		let row = $("<tr></tr>");
		row.append($("<td></td>").text(cat));
		row.append($("<td></td>").html(fnFormatText(question)));

		let tdAnswer = $("<td></td>");
		let selectEl = $("<select class='form-control form-control-sm'></select>");
		
		for (let j = 0; j < arAnswers[i].length; j++) {
			let opt = $("<option></option>").val(j).text(fnAnswerText(arAnswers[i][j]) + " (" + arAnswers[i][j].weight + ")");
			if (j === currentAnswerIdx) {
				opt.attr("selected", "selected");
			}
			selectEl.append(opt);
		}

		selectEl.change(function() {
			let selectedIdx = parseInt($(this).val(), 10);
			let existingComment = arPersonalPositions[i] ? arPersonalPositions[i].comment : "";
			arPersonalPositions[i] = {
				idx: selectedIdx,
				text: fnAnswerText(arAnswers[i][selectedIdx]),
				weight: arAnswers[i][selectedIdx].weight,
				comment: existingComment
			};
			let updatedResults = fnEvaluation();
			fnEvaluationCategories(updatedResults);
		});

		tdAnswer.append(selectEl);
		row.append(tdAnswer);

		// Kommentar-Spalte (Textarea statt Input für automatischen Zeilenumbruch / Vollanzeige)
		let tdComment = $("<td></td>");
		let commentInputTable = $("<textarea class='form-control form-control-sm' rows='1' style='resize: vertical; min-height: 31px;'></textarea>")
			.attr("placeholder", TEXT_COMMENT_PLACEHOLDER_SHORT)
			.val(currentComment)
			.on('input', function() {
				// Automatische Höhenanpassung beim Tippen
				this.style.height = 'auto';
				this.style.height = (this.scrollHeight) + 'px';

				if (!arPersonalPositions[i]) {
					arPersonalPositions[i] = { idx: currentAnswerIdx, text: currentAnswerText, weight: answerWeight, comment: "" };
				}
				arPersonalPositions[i].comment = $(this).val();
			});

		// Initiale Höhenanpassung falls bereits Text beim Laden vorhanden ist
		setTimeout(function() {
			commentInputTable.each(function() {
				this.style.height = 'auto';
				this.style.height = (this.scrollHeight) + 'px';
			});
		}, 50);

		tdComment.append(commentInputTable);
		row.append(tdComment);

		$("#detailedTableBody").append(row);
	}


	$("#resultsDetailed").show();
	$("#resultsExport").show(); 
	$("#sectionResults").show();
}

// Hilfsfunktion: Ersetzt Platzhalter, wandelt Markdown-Links um und formatiert Zeilenumbrüche
function fnFormatText(text) {
    if (!text) return "";

    var rawFormatName = selectedFormatName || TEXT_FORMAT_FALLBACK;

    var formatted = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function(match, label, url) {
        url = url.trim();
        var encodedFormat = encodeURIComponent(rawFormatName);
        var cleanUrl = url.replace(/\{selectedFormatName\}/g, encodedFormat);
        cleanUrl = cleanUrl.replace(/ /g, "%20");
        return '<a href="' + cleanUrl + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
    });

    formatted = formatted.replace(/\{selectedFormatName\}/g, rawFormatName);
    formatted = formatted.replace(/\n/g, "<br>");

    return formatted;
}


// Funktion zum Exportieren der Auswertung als eigenständige Single-Page-HTML-Datei
function fnExportHTML() {
    // 1. Aktuellen HTML-Inhalt des Ergebnis-Containers auslesen
    var resultsContent = $("#results").clone();

    // "File-O-Mat" als h1-Überschrift an den Anfang des Exports setzen
    resultsContent.prepend('<div id="descriptionHeading1"><h1>File-O-Mat</h1></div>');

    // Interaktive Elemente (z.B. Dropdown-Auswahlen in der detaillierten Ansicht) für den statischen Bericht aufbereiten
    resultsContent.find("select").each(function() {
        var selectedText = $(this).find("option:selected").text();
        $(this).replaceWith("<span>" + selectedText + "</span>");
    });

	// Eingabefelder und Textareas für Kommentare in der detaillierten Ansicht für den Export in Text umwandeln
    resultsContent.find("textarea.form-control-sm, input[type='text'].form-control-sm").each(function() {
        var commentVal = $(this).val();
        $(this).replaceWith("<span>" + (commentVal ? commentVal : "-") + "</span>");
    });

    // Ausblenden/Entfernen von Elementen, die nicht im Export landen sollen
    resultsContent.find("#resultsExport").remove();

    // Detaillierte Ansicht in der Export-Datei standardmäßig aufklappen
    resultsContent.find("details").attr("open", "open");

    // Datum und Uhrzeit der Erstellung (nach aktueller Sprache formatiert)
    var currentDate = new Date().toLocaleString(language === "de" ? "de-DE" : "en-GB");

    // 2. Einbettung der Styles direkt aus default.css
    var fullHtml = `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fnTranslate(TEXT_EXPORT_TITLE, { name: selectedFormatName })}</title>
  
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">

  <style>
    body { 
      font-family: 'Open Sans', sans-serif;
      font-size: 12pt;
      color: #192d46;
      padding: 2rem; 
      background-color: #f8f9fa; 
    }
    .container { 
      background-color: #ffffff; 
      padding: 2rem; 
      border-radius: 8px; 
      box-shadow: 0 0 10px rgba(0,0,0,0.1); 
    }
    
    h1 {
      font-size: 1.8rem !important;
      font-weight: bold !important;
      margin-bottom: 1rem !important;
    }

    h2 {
      font-size: 1.8rem !important;
      margin-top: 1.5rem !important;
      padding-bottom: 0.6rem !important;
    }

    summary {
      font-size: 1.4rem !important;
      cursor: pointer;
      user-select: none;
    }

    a { color:#007bb1;}
    a:link { color:#007bb1; } 
    a:visited { color:#007bb1; }
    a:active { color:#192d46; }
    a:hover { color:#192d46; text-decoration:underline; }

    #descriptionHeading1 { text-align: right; }

    #resultsHeading { padding-left: 5px; }

    @media print {
      body { padding: 0; background-color: #fff; }
      .container { box-shadow: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="container">
    ${resultsContent.html()}
    <hr class="mt-5">
    <footer class="text-muted text-center" style="font-size: 0.9rem;">
      <p>${fnTranslate(TEXT_EXPORT_FOOTER, { date: currentDate })}</p>
    </footer>
  </div>
</body>
</html>`;

    // 3. Download als .html-Datei im Browser anstoßen
    var blob = new Blob([fullHtml], { type: "text/html;charset=utf-8" });
    var fileName = TEXT_EXPORT_FILENAME_PREFIX + selectedFormatName.replace(/[^a-z0-9_-]/gi, "_") + ".html";

    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}