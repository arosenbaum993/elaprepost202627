# Lit & Comp II EOC — AI-Graded Writing Simulation

A Georgia Milestones **Literature and Composition II** practice simulation built as one self-contained HTML file. Students read a four-source informational packet on high school heat-safety rules, answer 20 selected-response and technology-enhanced items, and write one argument essay that Claude scores against the official GM eight-point, three-trait writing rubric. Results log to a Google Sheet with a built-in intervention report.

**Total: 34 points** — 26 selected-response/TE + 8 extended writing.

| File | What it is |
|---|---|
| `index.html` | The simulation. Deploy to GitHub Pages. |
| `LitComp2_ELA_AppScript.gs` | Google Apps Script logger + intervention report generator. |
| `support/index.html` | Parallel form at a 7th-grade reading level. Same rubric, same rigor. |
| `LitComp2_Support_AppScript.gs` | Logger for the support form, writing to its own Sheet. |

---

## Source documents used

Built against the four documents supplied for this form:

- **GM Rubric, Lit & Comp II** (effective 2025–2026, draft March 2025) — the eight-point, three-trait rubric. Transcribed **verbatim** into the AI rater's system prompt. Do not paraphrase it if you edit the file.
- **GaDOE 10th Grade ELA Standards** (approved May 2023) — every item carries a real `10.*` standard code.
- **GA ELA Blueprint, Lit & Comp II** (January 2025) — domains, point weighting, and item-type mix.
- **Test Structure** — the Interpreting Texts / Constructing Texts split and the LC II source-type combination.

---

## The source packet

The topic is a live schoolhouse argument: should the state athletic association keep its heat rules for outdoor practice? All four texts are **original, written for this assessment**, at a Grade 10 informational reading level. They follow the LC II source combination named in the Test Structure document.

| Source | Type | Title |
|---|---|---|
| 1 | Personal essay / memoir | *What the Thermometer Missed* — Andre Pittman, a chemistry teacher recalling a 1998 August practice |
| 2 | Editorial / opinion piece | *The Heat Rules Are Coaching Our Team Now* — The Tullis County Ledger |
| 3 | Website article with figure | *Why Two Thermometers Disagree* — Applied Physiology Review |
| 4 | Audio/video transcript | *Coastal Edition: Who Decides When It Is Too Hot?* — WTLS Public Radio |

The packet is built around a **real measurement conflict**. The editorial reports that practice was cancelled at an air temperature of 88 degrees when a sideline device read 92.4, and treats that gap as proof the rule is absurd. Source 3 explains that the two instruments answer different questions: a thermometer reports the temperature of the air, while wet bulb globe temperature reports how hard it is for a body to shed heat, with humidity carrying the most weight. Both numbers are correct. Source 4 has the physician answer the editorial's "lottery" objection directly, and the athletic director concede that the rule protects a judgment she is not sure she could make with a game on Friday.

Students cannot resolve this by deciding who is lying, because nobody is. They have to work out what each number counts. That is the whole assessment.

The packet uses the real WBGT framework and realistic values. Figure 1 shows WBGT climbing from 82.1 to 94.7 at a constant 88°F air temperature as relative humidity rises from 40% to 90%, which is why a coastal August afternoon is not the same event as an inland one. The county, schools, newspaper, station, and all four authors are fictional, so students cannot look up answers and no real district or organization is characterized.

Source 1 includes a teammate who collapses at practice and recovers fully. It is handled plainly, without medical detail, and he is alive and coaching in the present tense of the essay. Worth knowing before you assign it if a student has a related experience.

---

## Writing task

> **Research question:** Should the state athletic association keep its current heat rules for outdoor practice?
> **Purpose:** argue whether the association should keep, change, or replace the rules, supported with evidence from the sources.
> **Audience:** the association's rules review committee and families in the school district.

The checklist requires a claim, two reasons, evidence from at least three of the four sources, source crediting, an explicit explanation of why the 88-degree and 92.4 readings do not contradict each other, and a counterargument rebuttal.

The AI rater is told that recognizing the two readings measure different quantities is the central analytical move this task rewards, and that a fluent essay which never addresses the conflict has not met the Evidence and Elaboration demand.

---

## Item map and answer key

| # | Source(s) | Type | Pts | DOK | Standard | Domain | Key |
|---|---|---|---|---|---|---|---|
| 1 | S1 | Selected response | 1 | 2 | 10.T.C.1 | Context | C |
| 2 | S1 | Selected response | 1 | 1 | 10.L.V.3 | Language | B |
| 3 | S1 | Multi-select | 2 | 3 | 10.T.SS.2 | Structure & Style | any 2 of B, D, E |
| 4 | S1 | Selected response | 1 | 3 | 10.T.T.2 | Techniques | D |
| 5 | S1 | Selected response | 1 | 2 | 10.T.SS.1 | Structure & Style | A |
| 6 | S2 | Selected response | 1 | 2 | 10.T.T.3 | Techniques | B |
| 7 | S2 | Multi-select | 2 | 3 | 10.T.T.3 | Techniques | B, D |
| 8 | S2 | Selected response | 1 | 3 | 10.T.C.1 | Context | C |
| 9 | S2 | Selected response | 1 | 1 | 10.L.GC.2 | Language | D |
| 10 | S2 | Selected response | 1 | 3 | 10.T.C.2 | Context | A |
| 11 | S3 | Selected response | 1 | 2 | 10.T.T.2 | Techniques | C |
| 12 | S2, S3 | Multi-select | 2 | 3 | 10.T.RA.2 | Research & Analysis | any 2 of B, C, E |
| 13 | S2, S3 | Selected response | 1 | 3 | 10.T.T.2 | Techniques | B |
| 14 | S3 | Selected response | 1 | 2 | 10.L.V.2 | Language | D |
| 15 | All four | Drag & drop (ordered) | 2 | 3 | 10.T.RA.1 | Research & Analysis | r1 → r2 → r3 → r4 → r5 |
| 16 | S4 | Selected response | 1 | 2 | 10.T.C.1 | Context | A |
| 17 | S4 | Multi-select | 2 | 3 | 10.T.RA.2 | Research & Analysis | C, D |
| 18 | S4 | Selected response | 1 | 3 | 10.L.V.1 | Language | B |
| 19 | S2, S3, S4 | Multi-select | 2 | 4 | 10.T.T.2 / 10.T.RA.2 | Techniques | C, D |
| 20 | S1, S3 | Selected response | 1 | 3 | 10.L.GC.2 | Language | C |

**Item-type mix:** 14 one-point items + 6 two-point items — the same 28:12 ratio the blueprint specifies, scaled to half length.

**Domain points:** Techniques 8 · Research & Analysis 6 · Language 5 · Context 4 · Structure & Style 3 = 26.

Periods & Movements (10.T.PM) is intentionally absent. The blueprint marks it N/A for assessment points, and this form uses an all-informational source set where it does not apply.

**DOK spread:** DOK 1 = 8% · DOK 2 = 23% · DOK 3 = 62% · DOK 4 = 8%.

> **One assumption you should know about.** The January 2025 blueprint lists the official DOK point distribution as **TBD** on every line. The spread above is my judgment for a Grade 10 EOC, weighted toward DOK 3, not a published GaDOE figure. When GaDOE fills that table in, the DOK tags on each item are one-line edits in `QUESTIONS`.

---

## Secure testing (ported from the redline repo)

The writing-room protections from `arosenbaum993/redline` are active across the whole test, not just the essay:

- **Copy, cut, paste, and dragging text in from elsewhere are blocked**, including Ctrl/Cmd+V, Ctrl/Cmd+C, and right-click. Each attempt shows a red banner and is counted. Moving chips inside a drag-and-drop item is *not* blocked and is not counted.
- **Leaving the page locks the test.** If the tab loses focus for more than 25 seconds, a full-screen LOCKED overlay appears and the student cannot continue. This is not an idle timer: a student who sits and thinks, or stares at a passage for twenty minutes, is never locked out. Only losing page focus starts the clock. There is also no time limit and no auto-submit; the on-screen timer counts up for your information only.
- **You re-admit them with a code.** Default is `OSPREY25`, set at the top of `index.html`:
  ```js
  const TEACHER_UNLOCK_CODE = 'OSPREY25';
  const AWAY_GRACE_SECONDS  = 25;
  ```
  The code is case-insensitive. Change it per period if you want different codes.
- **Nothing is lost in a lockout.** Progress and the essay draft are saved to the browser before the lock appears, and restored on re-admit.
- **Integrity events never change a score.** Paste attempts, lockouts, and seconds away are logged to the Sheet for you to interpret. They do not deduct points.

This differs from redline in one way worth knowing: redline uses Firebase, so you re-admit students from a live monitor on your own screen. This simulation logs to a Google Sheet and has no live backend, so re-admission is a code you give the student instead of a button you click. If you want the live monitor, that needs redline's Firebase layer.

---

## Deployment

### Step 1 — the Google Sheet logger

The results Sheet is already created:
<https://docs.google.com/spreadsheets/d/1ATzai13FzEHoAE6LlyZDThpZSGFJyzgih86SAYJVcB8/edit>

That ID is pinned in `LitComp2_ELA_AppScript.gs` as `SPREADSHEET_ID`, so the logger writes to this file even if the script is later copied or deployed standalone.

1. Open that Sheet.
2. **Extensions → Apps Script**.
3. Delete the starter code, paste all of `LitComp2_ELA_AppScript.gs`, save.
4. **Deploy → New deployment → Web app**.
5. Execute as **Me**. Who has access: **Anyone**.
6. Authorize. Click through the "Google hasn't verified this app" warning → Advanced → Go to (project).
7. Copy the **`/exec` URL**. It looks like `https://script.google.com/macros/s/AKfycb.../exec`.

Verify before wiring it up: reload the Sheet, then use the **Lit & Comp II → Run test post** menu. Two rows appear in a `Responses` tab, one normal and one non-submission (shaded red). Delete both afterward.

### Step 2 — wire the URL into the simulation

The spreadsheet URL and the endpoint are two different things. The simulation cannot post to a `docs.google.com/spreadsheets/...` link; it posts to the Apps Script `/exec` URL from Step 1.

In `index.html`, replace the placeholder:

```js
const SHEETS_URL = 'PASTE_YOUR_APPS_SCRIPT_EXEC_URL_HERE';
```

`WORKER_URL` is already pointed at the existing Cloudflare proxy and needs no change.

### A note on the model

The simulation asks the Worker for `claude-sonnet-5`. It originally asked for `claude-sonnet-4-20250514`, which has since been retired and now returns a 404 — that is worth knowing because **any other simulation still pointed at that model ID is broken too, and will fail the same way.** The fix is the same one-line model swap.

Sonnet 5 runs adaptive thinking whenever the request omits a `thinking` field, and `max_tokens` caps thinking and response text together, so `max_tokens` is 4000 rather than the 1000 that sized the JSON alone. The response parser reads only text blocks, so the thinking blocks Sonnet 5 returns alongside them are ignored safely.

### Step 3 — publish

1. Upload `index.html` to a repo (or `arosenbaum993.github.io`). The filename must be exactly `index.html`, lowercase.
2. **Settings → Pages → Branch: main → Save.** Live in about a minute.

If the page loads blank, the filename is almost always the cause — check for `index (1).html` from a Mac download.

---

## Using the results for intervention

Every submission writes one row to **Responses**: domain scores, the three trait scores, the essay text, AI feedback, and the integrity counters. Non-submissions are shaded red; rows with paste attempts or lockouts are shaded amber.

Then run **Lit & Comp II → Build intervention report** from the Sheet menu. It creates a second tab with one row per student:

- The two weakest domains, as percentages
- Priority Grade 10 standard codes drawn from those domains and from the trait scores
- A written intervention focus — what to actually teach, not just what was missed
- A small-group assignment (A–F), and the sheet is sorted by it so you can pull groups directly

The groups are:

| Group | Focus |
|---|---|
| A | Task completion — no essay submitted; diagnose cause first |
| B | Evidence & citation (Trait 2 ≤ 1) |
| C | Organization & claim (Trait 1 ≤ 1) |
| D | Syntax & conventions (Trait 3 ≤ 1) |
| E | Source evaluation (weakest domain is Research & Analysis) |
| F | Enrichment / synthesis |

Re-run the report any time; it rebuilds from all logged rows, so it stays useful across the semester as you re-administer.

---

## Support reading level (Form B)

A parallel form for below-grade-level readers lives at `support/index.html`, served at
`https://arosenbaum993.github.io/elaprepost202627/support/`. Same repo, same Pages site, separate link.

**It is an accommodation, not a modification.** Only the text complexity drops. The analysis, the
standards, the item keys, and the rubric are identical to the on-level form, because these students
still sit the real Lit & Comp II EOC. Lowering the rubric would report them as fine when the actual
test will not.

| Lowered | Held constant |
|---|---|
| Average sentence length: 14.0 → 9.1 words | The 88° vs 92.4 measurement conflict at the center |
| Sentences over 25 words: 12 → 0 | All 20 items: same standards, domains, points, DOK, keys |
| Technical terms defined in context on first use | The GM eight-point, three-trait rubric, verbatim |
| Figure 1 simplified to whole numbers | The AI rater's system *and* user prompt, byte-identical |
| Fewer embedded clauses; shorter paragraphs | Secure testing, logger, intervention report |

Verified by script: **zero drift** across all 20 items on standard, domain, points, DOK, item type,
and answer key. Because the rater's prompts are byte-identical between the two forms, a trait score
means the same thing on both — which is what makes the data comparable.

The items were rewritten, not copied. Several interrogate specific text features (a metaphor, a
parallel-structure sentence), so simplifying the prose required rebuilding the items that point at it.

### Deploying Form B

It logs to **its own Sheet**, kept separate so the two populations never mix in one report.

1. Create a new Google Sheet for the support classes.
2. Copy its ID from the URL (between `/d/` and `/edit`) into `SPREADSHEET_ID` at the top of
   `LitComp2_Support_AppScript.gs`.
3. **Extensions → Apps Script**, paste that file, deploy as a web app exactly as before.
4. Paste the `/exec` URL into `SHEETS_URL` in `support/index.html`.

`WORKER_URL` and the teacher unlock code (`OSPREY25`) are shared with the on-level form. The
localStorage prefix differs, so a student who opens both never collides between them.

Run **Lit & Comp II — Support → Build intervention report** from the support Sheet. The groupings
(A–F) mean the same thing on both forms.

---

## Grading policy (do not weaken these)

The scoring rules below are deliberate and have been tested end to end:

- **The AI never grades a non-attempt.** Responses under 5 real words skip the API call entirely.
- **A non-submission scores 0 on all three traits**, hard-coded rather than AI-decided.
- **A non-submission is always Beginning Learner**, regardless of the selected-response score. A student with a perfect 26/26 objective section and no essay is Beginning Learner. This is a flat rule, not a cap.
- **The system prompt carries a backstop rule** telling the rater to return zeros for empty or off-task work, in case junk clears the word floor.
- **The rubric is verbatim** from the GaDOE PDF.

Students see right/wrong on the selected-response review. They never see correct answers or explanations.

---

## Engine changes from the base template

Four things were fixed rather than copied forward:

1. **Multi-source passages.** A question's `passage` can now be an array, so cross-source items show every source they draw on. The writing task shows all four.
2. **Drag-and-drop scoring was order-blind.** Dragging every chip into the zone in any order earned full credit. Ordered items now score by position, so an untouched bank scores 0 and a scrambled sequence scores 0.
3. **Multi-select had no cap at scoring time.** The UI limits selections to two, but a stale or edited saved state could score by selecting everything. Scoring now re-applies the cap. Partial credit is unchanged.
4. **Resuming lost the essay draft.** `writingText` was being saved but never restored. It is now, which matters far more with lockouts in play.

`DOMAIN_MAX` is also computed from the item bank instead of hardcoded, so domain totals can never drift out of sync when you edit items.
