// CSS-Dateien aus dem Ordner /styles
const design = ["default.css","buttons-colors-on.css", "progressbar.css"];


const addons = []


//	see files in folder /i18n/
// Sprachauswahl: 1. manuelle Auswahl (localStorage, via Button im Header),
//                2. sonst Browsersprache (deutsch => "de", alles andere => "en")
function fnGetLanguage() {
	var stored = null;
	try { stored = localStorage.getItem("fileomat_language"); } catch (e) {}
	if (stored === "de" || stored === "en") return stored;
	var browserLang = (navigator.languages && navigator.languages.length > 0 ? navigator.languages[0] : navigator.language) || "";
	return browserLang.toLowerCase().indexOf("de") === 0 ? "de" : "en";
}
const language = fnGetLanguage();


