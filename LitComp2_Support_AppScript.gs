/**
 * Georgia Milestones — Literature & Composition II (Grade 10)
 * SUPPORT READING LEVEL (Form B) — grade 7 text complexity, Grade 10 rubric
 * AI-Graded Writing Simulation: results logger + intervention report
 *
 * Deploy: Extensions > Apps Script, paste this file, then
 * Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * Copy the /exec URL into SHEETS_URL in index.html.
 */

// SUPPORT READING LEVEL (Form B) — this logs to its own spreadsheet, kept
// separate from the on-level results so the two forms are never mixed.
//
// Paste the ID of the NEW Sheet you create for this form. It is the long
// string in the Sheet's URL between /d/ and /edit. Leaving it blank also
// works: the script then writes to whichever Sheet it is bound to.
var SPREADSHEET_ID = '';

var SHEET_NAME = 'Responses';
var INTERVENTION_SHEET = 'Intervention Report';

var HEADERS = [
  'Timestamp',
  'Student Name',
  'Block',
  'Overall Score',
  'Achievement Level',
  'SR Correct',
  'SR Total',
  'Context (10.T.C)',
  'Structure & Style (10.T.SS)',
  'Techniques (10.T.T)',
  'Research & Analysis (10.T.RA)',
  'Language (10.L)',
  'Trait 1 — Purpose & Organization (0-3)',
  'Trait 2 — Evidence & Elaboration (0-3)',
  'Trait 3 — Language Usage & Conventions (0-2)',
  'Writing Total (0-8)',
  'Essay Submitted',
  'Essay Word Count',
  'Vocabulary Flags',
  'Paste Attempts',
  'Copy Attempts',
  'Lockouts',
  'Seconds Away From Test',
  'Integrity Notes',
  'Time on Task',
  'Overall Feedback',
  'Strengths',
  'Next Steps',
  'Teacher Summary',
  'Essay Text'
];

/* ────────────────────────────────────────────────
   WEB APP ENTRY POINTS
   ──────────────────────────────────────────────── */

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var sheet = getSheet_();

    sheet.appendRow([
      new Date(),
      d.studentName || '',
      d.block || '',
      d.overallScore || '',
      d.achievementLevel || '',
      d.correctItems != null ? d.correctItems : '',
      d.totalItems != null ? d.totalItems : '',
      d.contextScore || '',
      d.structureStyleScore || '',
      d.techniquesScore || '',
      d.researchAnalysisScore || '',
      d.languageScore || '',
      d.trait1Score != null ? d.trait1Score : 0,
      d.trait2Score != null ? d.trait2Score : 0,
      d.trait3Score != null ? d.trait3Score : 0,
      (Number(d.trait1Score) || 0) + (Number(d.trait2Score) || 0) + (Number(d.trait3Score) || 0),
      d.essaySubmitted === false ? 'NO — non-submission' : 'Yes',
      d.essayWordCount != null ? d.essayWordCount : 0,
      d.vocabularyFlags || 'None',
      d.pasteAttempts != null ? d.pasteAttempts : 0,
      d.copyAttempts != null ? d.copyAttempts : 0,
      d.lockouts != null ? d.lockouts : 0,
      d.secondsAway != null ? d.secondsAway : 0,
      d.integrityNotes || 'Clean',
      d.timeOnTask || '',
      d.overallFeedback || '',
      d.strengths || '',
      d.nextSteps || '',
      d.teacherSummary || '',
      d.essayText || '[No response submitted]'
    ]);

    formatLastRow_(sheet);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    'Lit & Comp II AI Writing Simulation logger is live. ' +
    'Rows logged: ' + Math.max(0, getSheet_().getLastRow() - 1)
  );
}

/* ────────────────────────────────────────────────
   SHEET SETUP
   ──────────────────────────────────────────────── */

/**
 * Resolve the target spreadsheet. Prefers the pinned ID so the logger keeps
 * writing to the right file regardless of how the script is deployed, and
 * falls back to the bound spreadsheet if the ID is blank or unreachable.
 */
function getSS_() {
  if (SPREADSHEET_ID) {
    try {
      return SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (e) {
      // Fall through to the bound spreadsheet rather than failing the POST.
    }
  }
  var bound = SpreadsheetApp.getActiveSpreadsheet();
  if (!bound) throw new Error('No spreadsheet available. Set SPREADSHEET_ID or bind this script to a Sheet.');
  return bound;
}

function getSheet_() {
  var ss = getSS_();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var head = sheet.getRange(1, 1, 1, HEADERS.length);
    head.setFontWeight('bold')
        .setBackground('#1b3a5c')
        .setFontColor('#ffffff')
        .setVerticalAlignment('middle')
        .setWrap(true);
    sheet.setFrozenRows(1);
    sheet.setFrozenColumns(2);
    sheet.setRowHeight(1, 56);

    sheet.setColumnWidth(2, 150);  // Student Name
    sheet.setColumnWidth(30, 420); // Essay Text
    for (var c = 26; c <= 29; c++) sheet.setColumnWidth(c, 300); // feedback columns
  }
  return sheet;
}

function formatLastRow_(sheet) {
  var r = sheet.getLastRow();
  if (r < 2) return;

  sheet.getRange(r, 1, 1, HEADERS.length).setVerticalAlignment('top').setWrap(true);

  // Red-flag a non-submission so it is visible at a glance.
  if (sheet.getRange(r, 17).getValue().toString().indexOf('NO') === 0) {
    sheet.getRange(r, 1, 1, HEADERS.length).setBackground('#fde8e8');
  }
  // Amber-flag any integrity event.
  else if (Number(sheet.getRange(r, 20).getValue()) > 0 ||
           Number(sheet.getRange(r, 22).getValue()) > 0) {
    sheet.getRange(r, 1, 1, HEADERS.length).setBackground('#fff6e0');
  }
}

/* ────────────────────────────────────────────────
   TEACHER MENU + INTERVENTION REPORT
   ──────────────────────────────────────────────── */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Lit & Comp II — Support')
    .addItem('Build intervention report', 'buildInterventionReport')
    .addSeparator()
    .addItem('Run test post (verify backend)', 'testPost')
    .addToUi();
}

/**
 * Reads every logged response and writes a teacher-facing planning sheet:
 * one row per student, the weakest domains named, and a suggested
 * intervention focus derived from the domain percentages and trait scores.
 */
function buildInterventionReport() {
  var ss = getSS_();
  var src = ss.getSheetByName(SHEET_NAME);
  if (!src || src.getLastRow() < 2) {
    SpreadsheetApp.getUi().alert('No responses logged yet.');
    return;
  }

  var out = ss.getSheetByName(INTERVENTION_SHEET) || ss.insertSheet(INTERVENTION_SHEET);
  out.clear();

  var outHeaders = [
    'Student Name', 'Block', 'Achievement Level', 'Overall Score',
    'Writing Total (0-8)', 'Lowest Domain', 'Second Lowest Domain',
    'Priority Standard(s)', 'Suggested Intervention Focus',
    'Small-Group Assignment', 'Integrity Flag', 'AI Teacher Summary'
  ];
  out.appendRow(outHeaders);
  out.getRange(1, 1, 1, outHeaders.length)
     .setFontWeight('bold').setBackground('#1b3a5c').setFontColor('#ffffff').setWrap(true);
  out.setFrozenRows(1);
  out.setRowHeight(1, 48);

  var data = src.getRange(2, 1, src.getLastRow() - 1, HEADERS.length).getValues();

  var DOMAIN_COLS = [
    { name: 'Context',              col: 7,  std: '10.T.C.1, 10.T.C.2' },
    { name: 'Structure & Style',    col: 8,  std: '10.T.SS.1, 10.T.SS.2' },
    { name: 'Techniques',           col: 9,  std: '10.T.T.2, 10.T.T.3' },
    { name: 'Research & Analysis',  col: 10, std: '10.T.RA.1, 10.T.RA.2' },
    { name: 'Language',             col: 11, std: '10.L.GC.2, 10.L.V' }
  ];

  var rows = [];

  for (var i = 0; i < data.length; i++) {
    var row = data[i];
    if (!row[1]) continue; // no student name

    // Score each domain as a percentage from its "x/y" string.
    var scored = DOMAIN_COLS.map(function (d) {
      return { name: d.name, std: d.std, pct: pctOf_(row[d.col]) };
    }).filter(function (d) { return d.pct !== null; });

    scored.sort(function (a, b) { return a.pct - b.pct; });

    var low1 = scored[0] || { name: '—', std: '', pct: 1 };
    var low2 = scored[1] || { name: '—', std: '', pct: 1 };

    var t1 = Number(row[12]) || 0;
    var t2 = Number(row[13]) || 0;
    var t3 = Number(row[14]) || 0;
    var writingTotal = Number(row[15]) || 0;
    var essayMissing = String(row[16]).indexOf('NO') === 0;

    rows.push([
      row[1],                                   // name
      row[2],                                   // block
      row[4],                                   // achievement level
      row[3],                                   // overall score
      writingTotal,
      low1.name + ' (' + fmtPct_(low1.pct) + ')',
      low2.name + ' (' + fmtPct_(low2.pct) + ')',
      priorityStandards_(low1, low2, t1, t2, t3, essayMissing),
      interventionFocus_(low1, low2, t1, t2, t3, essayMissing),
      groupFor_(low1.name, t1, t2, t3, essayMissing),
      integrityFlag_(row[19], row[21], essayMissing),
      row[28]                                   // AI teacher summary
    ]);
  }

  if (!rows.length) {
    SpreadsheetApp.getUi().alert('No scoreable rows found.');
    return;
  }

  out.getRange(2, 1, rows.length, outHeaders.length).setValues(rows).setWrap(true).setVerticalAlignment('top');
  out.setColumnWidth(9, 340);
  out.setColumnWidth(12, 340);
  out.sort(10); // cluster students by small-group assignment

  SpreadsheetApp.getUi().alert(
    'Intervention report built for ' + rows.length + ' student response(s).\n\n' +
    'Rows are sorted by small-group assignment so you can pull groups directly.'
  );
}

/* ── helpers ── */

function pctOf_(cell) {
  var m = String(cell).match(/^(\d+)\s*\/\s*(\d+)$/);
  if (!m) return null;
  var denom = Number(m[2]);
  if (!denom) return null;
  return Number(m[1]) / denom;
}

function fmtPct_(p) {
  return Math.round(p * 100) + '%';
}

function priorityStandards_(low1, low2, t1, t2, t3, essayMissing) {
  var out = [];
  if (essayMissing) out.push('10.T.SS.1.d, 10.T.RA.1.c (task completion first)');
  if (low1.std) out.push(low1.std);
  if (low2.std && low2.pct < 0.7) out.push(low2.std);
  if (t1 <= 1) out.push('10.T.SS.1.b/c/d (organization, transitions)');
  if (t2 <= 1) out.push('10.T.RA.1.b/c, 10.T.T.3.c (evidence, citation)');
  if (t3 <= 0) out.push('10.L.GC.2.b/c/e (syntax, parallel structure)');
  return out.join('; ') || 'On track — enrichment';
}

function interventionFocus_(low1, low2, t1, t2, t3, essayMissing) {
  if (essayMissing) {
    return 'NO ESSAY SUBMITTED. Before any skill intervention, determine cause: time management, ' +
           'technology access, or task avoidance. Re-administer the writing task under supervision ' +
           'with a scaffolded planning organizer before drawing conclusions about writing ability.';
  }

  var parts = [];

  if (t1 <= 1) parts.push('Purpose & Organization is the binding constraint. Teach a claim-reason-evidence ' +
    'outline before drafting; require a transition bank between body paragraphs; conference on introductions ' +
    'that state a defensible claim rather than restate the prompt.');
  if (t2 <= 1) parts.push('Evidence & Elaboration is weak. Drill the quote sandwich: set up, cite, explain. ' +
    'Require two pieces of evidence from two different sources per body paragraph and an explicit sentence ' +
    'connecting each to the claim. Reteach MLA in-text crediting (10.T.RA.1.b).');
  if (t3 === 0) parts.push('Conventions interfere with meaning. Target sentence-boundary errors and verb-tense ' +
    'consistency in short daily edits before addressing style.');
  else if (t3 === 1) parts.push('Conventions show partial command. Move to syntax variety and parallel structure ' +
    '(10.L.GC.2.e) through sentence-combining practice.');

  if (low1.pct < 0.6) {
    parts.push('Reading-side priority: ' + low1.name + ' at ' + fmtPct_(low1.pct) + '. ' + readingMove_(low1.name));
  }
  if (low2.pct < 0.6) {
    parts.push('Secondary: ' + low2.name + '. ' + readingMove_(low2.name));
  }

  if (!parts.length) {
    return 'Performing at or above expectation across domains. Extend with a synthesis task using four or more ' +
           'sources and require counterargument rebuttal with conceded ground.';
  }
  return parts.join(' ');
}

function readingMove_(domain) {
  switch (domain) {
    case 'Context':
      return 'Practice identifying author purpose, intended audience, and how publication venue shapes a text ' +
             'before reading for content.';
    case 'Structure & Style':
      return 'Annotate texts for organizational pattern and shifts in tone; compare how the same claim is ' +
             'structured in an editorial versus a data-driven article.';
    case 'Techniques':
      return 'Focus on rhetorical appeals and logical fallacies; have students label appeals in an editorial ' +
             'and rewrite one fallacious passage as a valid argument.';
    case 'Research & Analysis':
      return 'Teach source triangulation: when two sources report conflicting figures, identify what each ' +
             'figure counts and which source is more credible for the question at hand.';
    case 'Language':
      return 'Build vocabulary through morphology (roots and affixes) and context-clue routines using the ' +
             'flagged words from this administration.';
    default:
      return 'Review the item-level data for this domain.';
  }
}

function groupFor_(lowDomain, t1, t2, t3, essayMissing) {
  if (essayMissing) return 'A — Task completion / re-administer';
  if (t2 <= 1) return 'B — Evidence & citation';
  if (t1 <= 1) return 'C — Organization & claim';
  if (t3 <= 1) return 'D — Syntax & conventions';
  if (lowDomain === 'Research & Analysis') return 'E — Source evaluation';
  return 'F — Enrichment / synthesis';
}

function integrityFlag_(pastes, lockouts, essayMissing) {
  var p = Number(pastes) || 0;
  var l = Number(lockouts) || 0;
  var notes = [];
  if (p > 0) notes.push(p + ' paste attempt(s)');
  if (l > 0) notes.push(l + ' lockout(s)');
  if (essayMissing && l > 0) notes.push('possible off-task navigation');
  return notes.join(', ') || 'Clean';
}

/* ────────────────────────────────────────────────
   TEST HARNESS
   Run testPost() from the editor to verify the backend
   independently of the HTML front end.
   ──────────────────────────────────────────────── */

function testPost() {
  // Case 1: a normal scored submission.
  doPost({ postData: { contents: JSON.stringify({
    studentName: 'TEST — Support Normal Submission',
    block: '2',
    overallScore: '24/34',
    achievementLevel: 'Proficient Learner',
    correctItems: 18,
    totalItems: 26,
    contextScore: '3/4',
    structureStyleScore: '2/3',
    techniquesScore: '5/8',
    researchAnalysisScore: '3/6',
    languageScore: '5/5',
    trait1Score: 2, trait2Score: 2, trait3Score: 2,
    essaySubmitted: true,
    essayWordCount: 412,
    vocabularyFlags: 'Q7, Q13',
    pasteAttempts: 0, copyAttempts: 0, lockouts: 0, secondsAway: 0,
    integrityNotes: 'Clean',
    timeOnTask: '48:12',
    overallFeedback: 'Clear claim with adequate structure; evidence is present but thinly explained.',
    strengths: 'States a defensible claim in the introduction. Uses two sources.',
    nextSteps: 'Explain how each quotation supports the claim. Credit sources consistently.',
    teacherSummary: 'Proficient. Target evidence elaboration and source crediting.',
    essayText: 'Sample essay text for backend verification.'
  })}});

  // Case 2: a non-submission. Must land as Beginning Learner with all traits 0.
  doPost({ postData: { contents: JSON.stringify({
    studentName: 'TEST — Support Non-Submission',
    block: '2',
    overallScore: '14/34',
    achievementLevel: 'Beginning Learner',
    correctItems: 14,
    totalItems: 26,
    contextScore: '2/4',
    structureStyleScore: '1/3',
    techniquesScore: '4/8',
    researchAnalysisScore: '2/6',
    languageScore: '5/5',
    trait1Score: 0, trait2Score: 0, trait3Score: 0,
    essaySubmitted: false,
    essayWordCount: 0,
    vocabularyFlags: 'None',
    pasteAttempts: 2, copyAttempts: 0, lockouts: 1, secondsAway: 47,
    integrityNotes: '2 paste attempts, 1 lockout',
    timeOnTask: '19:03',
    overallFeedback: 'No extended writing response was submitted.',
    strengths: '',
    nextSteps: 'Submit a complete response that addresses the prompt.',
    teacherSummary: 'STUDENT DID NOT SUBMIT AN ESSAY. Traits auto-scored 0.',
    essayText: '[No response submitted]'
  })}});

  Logger.log('Two test rows written. Check the Responses sheet, then delete the TEST rows.');
}
