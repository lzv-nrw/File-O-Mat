// GENERAL.JS based on http://www.mat-o-wahl.de
// General functions / Allgemeine Verarbeitungen
// License: GPL 3
// Mathias Steudtner http://www.medienvilla.com
// Modified for / Angepasst für
// File-O-Mat / Evaluate File Formats
// https://hbz-nrw.de/ https://www.lzv.nrw/
// Christian Sievers

var version = "0.6.0.custom.categories";

var arCategories = [];
var arQuestionsLong = [];
var arAnswers = []; // Speichert die Antwortmöglichkeiten + Gewichtung pro Frage
var arPersonalPositions = []; // Speichert das gewählte Antwort-Objekt {idx, text, weight, comment}
var activeQuestion = 0; 
var totalQuestions = 0;

var selectedFormatName = ""; 

// Ersetzt Platzhalter ({x}, {name}, ...) in i18n-Vorlagentexten
function fnTranslate(template, values) {
	if (typeof template === "undefined") return "";
	var result = template;
	for (var key in values) {
		result = result.split("{" + key + "}").join(values[key]);
	}
	return result;
}

// Sprachumschalter im Header: Auswahl merken und Seite neu laden
function fnSwitchLanguage() {
	var next = (language === "de") ? "en" : "de";
	try { localStorage.setItem("fileomat_language", next); } catch (e) {}
	location.reload();
}

// Statistische Texte (HTML) mit den i18n-Texten befüllen
function fnInitStaticTexts() {
	document.documentElement.setAttribute("lang", language);
	$("#languageSwitchButton").text(language === "de" ? "EN" : "DE").attr("title", TEXT_LANGUAGE_SWITCH);
	$("#descriptionText").text(TEXT_DESCRIPTION_TEXT);
	$("#formatLabel").html("<strong>" + TEXT_FORMAT_LABEL + "</strong>");
	$("#formatNote").attr("placeholder", TEXT_FORMAT_PLACEHOLDER);
	$("#descriptionButtonStart").text(TEXT_BUTTON_START);
	$("#explanationHeading").text(TEXT_EXPLANATION_HEADING);
	$("#explanationButtonNext").text(TEXT_BUTTON_START_QUESTIONS);
	$("#showQuestionsQuestion").text(TEXT_QUESTION_LOADING);
	$("#resultsHeadingText").text(TEXT_RESULTS_HEADING);
	$("#resultsPrintButton").text(TEXT_BUTTON_PRINT);
	$("#resultsExportButton").text(TEXT_BUTTON_EXPORT);
	$("#footerImprint").text(TEXT_FOOTER_IMPRINT);
	$("#footerPrivacy").text(TEXT_FOOTER_PRIVACY);
	$("#infoModalLabel").text(TEXT_INFO_MODAL_HEADING);
	$("#infoModalBody").html(TEXT_INFO_MODAL_BODY);
	$("#infoModalCloseButton").text(TEXT_INFO_MODAL_CLOSE);
}

function fnReadCsv(csvFile, fnCallback) {
 $.ajax({ 
	type: "GET", 
	url: csvFile,
	dataType: "text", 
	cache: false, // Verhindert aggressives Caching der CSV
	contentType: "application/x-www-form-urlencoded",
	error: function(objXML, textStatus, errorThrown) {
		console.log("Fehler beim Laden der Datei: " + csvFile);
		$("#descriptionExplanation").html("<span class='text-danger'>" + TEXT_CSV_LOAD_ERROR + "</span>");
	}
 }).done(function(data) {
	fnCallback(data);
 });	
}

function fnEvaluation() {
	$("#sectionDescription").empty().hide();
	$("#sectionShowQuestions").empty().hide();
	$("#sectionVotingButtons").empty().hide();	
	$("#sectionNavigation").empty().hide();
	$("#sectionCommentBox").empty().hide();
	
	var categoryScores = {};
	var categoryMax = {};

	// Berechnung der maximal erreichbaren Punkte und der erreichten Punkte pro Kriterium
	for (let i = 0; i < totalQuestions; i++) {
		let cat = arCategories[i];
		
		if (!categoryMax[cat]) { 
            categoryMax[cat] = 0; 
            categoryScores[cat] = 0; 
        }

		// Finde das höchste Gewicht dieser Frage
		let maxWeight = 0;
		if(arAnswers[i] && arAnswers[i].length > 0) {
		    maxWeight = Math.max(...arAnswers[i].map(a => a.weight));
        }
		categoryMax[cat] += maxWeight;

		// Addiere gewählte Punktzahl, falls nicht übersprungen (99)
		if (arPersonalPositions[i] && arPersonalPositions[i] !== 99) {
			categoryScores[cat] += arPersonalPositions[i].weight;
		}
	}

	return { scores: categoryScores, max: categoryMax };
}

function fnPercentage(value, max) {
    if(max === 0) return 0;
	var percent = value * 100 / max;
	return Math.round(percent); 
}

function fnBarImage(percent) {
	if (percent <= 33) { return "bg-danger"; }
	else if (percent <= 66) { return "bg-warning"; }
	else { return "bg-success"; }
}