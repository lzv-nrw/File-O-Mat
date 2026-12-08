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
