// ENGLISH TEXTS
// File-O-Mat / Language: English

// Start page
var TEXT_DESCRIPTION_TEXT = "A simple questionnaire that helps to evaluate file formats for their suitability for long-term availability.";
var TEXT_FORMAT_LABEL = "File format to be evaluated (e.g. PDF, TIFF, XML):";
var TEXT_FORMAT_PLACEHOLDER = "Enter format name here...";
var TEXT_BUTTON_START = "Start";

// Explanation page
var TEXT_EXPLANATION_HEADING = "Usage guide";
// Explanation text as a single block (HTML). Placeholders replaced at render time:
// {total} = number of questions, {categories} = HTML list of criteria
var TEXT_EXPLANATION_BODY = `
<p>There are {total} questions in total that help you assess the risk that a format may no longer be usable in the future. The questions are grouped by the following criteria:</p>
{categories}
<p>Most questions can be answered with "Yes" or "No". The answer "Other" should be chosen when neither fully applies, the answer is not known, or the question should be skipped.</p>
<p>All answers are weighted by points. The evaluation sums up the points per criterion. A low total score indicates an increased risk. A higher total score means a lower risk and indicates that a format is more suitable for long-term availability.</p>
<p>To ensure that the assessment is transparent, a comment or a brief explanation can be added for each answer.</p>
<p>The results page allows you to make further adjustments to the responses and comments and can be exported in various formats.</p>
<p>🚧 This tool is still in its testing phase. Please send any suggestions, technical notes and subject-specific feedback to <a href='mailto:christian.sievers@hbz-nrw.de?subject=File-O-Mat'>christian.sievers@hbz-nrw.de</a> 🚧</p>
`;
var TEXT_BUTTON_START_QUESTIONS = "Start questions";

// Questions
var TEXT_QUESTION_LOADING = "Loading question...";
var TEXT_QUESTION_COUNTER = "Question {x} of {y}";
var TEXT_CATEGORY_PREFIX = "Category: ";
var TEXT_UNNAMED_FORMAT = "unnamed format";
var TEXT_FORMAT_FALLBACK = "file format";
var TEXT_COMMENT_LABEL = "Comment (optional):";
var TEXT_COMMENT_PLACEHOLDER = "Short reasoning or note on the answer...";
var TEXT_COMMENT_PLACEHOLDER_SHORT = "Comment...";

// Results
var TEXT_RESULTS_HEADING = "Results by criterion";
var TEXT_RESULTS_HEADING_FORMAT = "Evaluation of: {name}";
var TEXT_RESULTS_TOTAL_LABEL = "Total score";
var TEXT_POINTS_UNIT = "points";
var TEXT_RESULTS_DETAIL_SUMMARY = "Detailed answer overview";
var TEXT_TABLE_HEADER_CRITERION = "Criterion";
var TEXT_TABLE_HEADER_QUESTION = "Question";
var TEXT_TABLE_HEADER_ANSWER = "Answer (points)";
var TEXT_TABLE_HEADER_COMMENT = "Comment";
var TEXT_BUTTON_PRINT = "Save as PDF / Print";
var TEXT_BUTTON_EXPORT = "Export results as HTML";

// Footer
var TEXT_FOOTER_IMPRINT = "Legal notice";
var TEXT_FOOTER_PRIVACY = "Privacy policy";

// HTML export
var TEXT_EXPORT_TITLE = "Evaluation: {name}";
var TEXT_EXPORT_FOOTER = "Generated with <a href='https://www.lzv.nrw/file-o-mat/'>File-O-Mat</a> on {date}";
var TEXT_EXPORT_FILENAME_PREFIX = "Evaluation_";

// Miscellaneous
var TEXT_LANGUAGE_SWITCH = "Switch language";
var TEXT_CSV_LOAD_ERROR = "Error: The questions file could not be loaded. Please contact the administrator.";

// Info modal (via the info button in the header)
var TEXT_INFO_MODAL_HEADING = "About File-O-Mat";
// Information text as a single block (HTML)
var TEXT_INFO_MODAL_BODY = `
<p dir="auto">File-O-Mat is an easy-to-use questionnaire that enables you to assess file formats for their suitability for long-term preservation. The result is a risk analysis broken down by criteria.</p>

<p dir="auto">The tool has been <strong>developed based on</strong> the <a href="https://git.slub-dresden.de/digital-preservation/judge_fileformats" class="external-link" rel="noopener nofollow" aria-label="https://git.slub-dresden.de/ digital-preservation/judge_fileformats‘ data-tooltip-position=’top" target="_blank">judge_fileformats</a> script from <strong>SLUB Dresden</strong>, which in turn is based on the draft by <a href="https://github.com/usnationalarchives/digital-preservation/tree/master/Digital_Preservation_Risk_Matrix" class=‘external-link’ rel="noopener nofollow" aria-label=‘https://github.com/usnationalarchives/digital-preservation/tree/master/Digital_Preservation_Risk_Matrix’ data-tooltip-position=‘top’ target="_blank"> Digital Preservation Risk Matrix</a> of the <strong>US National Archives</strong>. Compared to these, the number of questions has been reduced and less specialist knowledge is required. The browser-based implementation enables easy access. Contextual explanations and pre-formulated search queries tailored to the respective file format help users to search for the required information</p>
<p dir="auto"><strong>The target audience</strong> are scientific researchers and RDM staff, who can get assistance in choosing a suitable file format. </p>
<p dir="auto">The <strong>evaluation of the criteria</strong> is based on a points system. The evaluation totals the points for each category. A low total score indicates an increased risk. A higher total score, on the other hand, signifies a lower risk and indicates that a format is more suitable for long-term preservation. The weighing of the answers reflects the editorial decision of the team at the <a href="https://www.lzv.nrw/" class="external-link" rel="noopener nofollow" aria-label=‘https://www.lzv.nrw/’ data-tooltip-position=‘top’ target="_blank">Landesinitiative LZV.nrw</a>. </p>
<p dir="auto">In <strong>cases of doubt</strong> or where composite file formats are involved, such as multimedia container formats, the response ‘Other’ or the more conservative option should be selected. This is because it makes more sense to overestimate a risk rather than underestimate it.</p>
<p dir="auto">To ensure the assessment is transparent, a <strong>comment</strong> or a brief explanation can be added for each answer.</p>

<p dir="auto">The <strong>evaluation</strong> offers the option to adjust the answers once more. It can be printed as a PDF or exported as an HTML file, allowing different file formats to be compared and the reasons for choosing or rejecting a particular format to be documented.</p>

<p dir="auto">A <strong>note</strong> on the use of Google: AI summaries should not be accepted uncritically. It is the user’s responsibility to critically assess the search results and identify the key information required to answer the question. As always, it is important to check the original sources.</p>

<p dir="auto">All user input is processed exclusively locally within the user’s browser; no data processing takes place on a server. The <a href="https://github.com/lzv-nrw/File-O-Mat" class="external-link" rel=‘noopener nofollow’ aria-label=‘https://github.com/lzv-nrw/File-O-Mat’ data-tooltip-position=‘top’ target="_blank">source code</a> of the tool has been deliberately kept simple and free of complex dependencies. It is freely available, and it is easy to adapt the tool to your own requirements by simply editing the table.</p>
<hr>
<p dir="auto"><strong>Further information on the long-term stability of file formats</strong> </p>
<p dir="auto"><strong>nestor Competence Network for Digital Long-Term Archiving</strong><br>
<a href="https://www.langzeitarchivierung.de/Webs/nestor/DE/Publikationen/publikationen_node.html" class="external-link" rel="noopener nofollow" aria-label="https://www.langzeitarchivierung.de/Webs/nestor/DE/ Publications/publikationen_node.html‘ data-tooltip-position=’top" target="_blank">nestor</a> brings together expertise from across Germany on the subject of long-term availability and publishes guides and advice. </p>
<p dir="auto"><strong>File formats with long-term stability according to an assessment by LZV.nrw</strong><br>
The interactive table from the Landesinitiative LZV.nrw provides an overview of <a href="https://www.lzv.nrw/dateiformate/" class="external-link" rel=‘noopener nofollow’ aria-label=‘https://www.lzv.nrw/dateiformate/’ data-tooltip-position=‘top’ target="_blank">common file formats and their long-term stability</a>.</p>
The overview <a href="https://docs.google.com/spreadsheets/d/ 1XjEjFBCGF3N1spNZc1y0DG8_Uyw18uG2j8V2bsQdYjk‘ class="external-link" rel="noopener nofollow" aria-label=’https://docs.google.com/spreadsheets/d/ 1XjEjFBCGF3N1spNZc1y0DG8_Uyw18uG2j8V2bsQdYjk‘ data-tooltip-position=’top" target= ‘_blank’>International Comparison of Recommended File Formats</a>, compiled by the Open Preservation Foundation, provides a detailed overview of how the long-term stability of various file formats is assessed by major international archives and institutions. (English language)</p>
<p dir="auto"><strong>Catalogue of Archival File Formats</strong><br>
The <a href="https://kost-ceco.ch/cms/kad_main_de.html" class="external-link" rel="noopener nofollow" aria-label="https://kost-ceco.ch/cms/ kad_main_de.html‘ data-tooltip-position=’top" target="_blank">Co-ordination Centre for the Long-Term Archiving of Electronic Records</a> (KOST) provides recommendations for file formats suitable for archiving. (German, French and Italian language)</p>

<p dir="auto"><strong>Information on file formats from IANUS</strong><br>
The pages of <a href="https://ianus-fdz.de/it-empfehlungen/dateiformate/index/" class="external-link" rel="noopener nofollow" aria-label=‘https://ianus-fdz.de/it-empfehlungen/dateiformate/index/’ data-tooltip-position=‘top’ target="_blank" >IANUS</a> provide detailed information on the specific characteristics of various file formats and their long-term stability.</p>
`;
var TEXT_INFO_MODAL_CLOSE = "Close";
