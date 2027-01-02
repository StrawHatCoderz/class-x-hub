# Result document rules

How the result PDF is laid out and written. What goes in it (states, wording, how much to show) is in `EVALUATION_RULES.md`. Make every PDF with `tools/result_pdf.py`, so the look never drifts. This repository is public: never put a learner's answers or results in it.

## File
- **F1** One PDF per upload, named `Results - <set>.pdf`.
- **F2** Saved in the attempt folder in Drive, beside the correct-answers document. Never in the repository.

## Page
- **P1** A5, portrait, so it reads on a phone without zooming far.
- **P2** Margins: 12 mm left and right, 14 mm top and bottom.
- **P3** White paper, one column, text aligned left.
- **P4** A question is never split across two pages.
- **P5** A footer shows the set name and "Page 1 of 2".

## Order and hierarchy
1. **Title:** the set name.
2. **Subtitle:** subject, chapter and upload date.
3. **Summary box:** how many are correct (left out when none), which to redo, which to send again.
4. **Questions**, in page order. Each has: number and short title, state tag, issue name, note, "Formula to use" box when needed (B2), then the "Do this" box.

- **H1** A thin line and space separate questions.
- **H2** Leave out any part that has nothing to say. A Correct answer is usually the heading and tag only.

## Explaining a Redo question
- **B1** The note says what went wrong and why, not only that it is wrong.
- **B2** The "Formula to use" box gives the formula or rule behind the step that went wrong, and says what its letters mean.
- **B3** Leave the formula box out when the only slip is in adding, subtracting, multiplying or dividing.
- **B4** Never repeat a formula the learner already wrote correctly.
- **B5** The "Do this" box has short numbered steps, one action each, that start from where it went wrong. They stop before the final answer. For a Wrong answer they also leave the question's numbers out (W4 in `EVALUATION_RULES.md`).

## Fonts
The same families as the site, from `static/fonts`.

| Use | Font | Size / line (pt) |
|---|---|---|
| Title | Literata SemiBold | 18 / 24 |
| Subtitle, footer | Public Sans Regular | 9 / 13 |
| Question heading | Public Sans SemiBold | 12 / 17 |
| Tag | Public Sans SemiBold | 9 / 13 |
| Note, summary, box | Public Sans Regular | 11 / 16 |

- **T1** Nothing below 9 pt. Reading text is never below 11 pt.
- **T2** Bold only the one wrong value or the key word. No italics, underlines or all capitals.

## Colours
| Use | Text | Background |
|---|---|---|
| Body text | `#1E2430` | white |
| Quiet text | `#5B6372` | white |
| Correct tag | `#155E75` | `#E6F0F3` |
| Redo tag | `#B23A30` | `#FBEAE8` |
| Cannot check tag | `#5B6372` | `#E2E5EA` |
| "Do this" box | `#1E2430` | `#FFF6D6` |
| "Formula to use" box | `#1E2430` | `#E6F0F3` |
| Summary box | `#1E2430` | `#F7F8FA` |
| Lines | | `#E2E5EA` |

- **K1** Colour never carries the meaning alone: every tag has its words.
- **K2** No left-border stripes, shadows, gradients, emoji or decorative icons.

## Tags
- **G1** Correct: "Correct" or "Correct, steps missing".
- **G2** Partly right, Wrong and Not attempted: "Redo", followed by the state in quiet text.
- **G3** Cannot check: "Send again".

## Writing
- **W1** Speak to the learner as "you", in short sentences and easy words.
- **W2** Start with what was right, then where it first went wrong.
- **W3** Note: at most three sentences. "Do this" box: two to four steps (one is enough for Not attempted).
- **W4** Write maths with × ÷ − and keep one calculation on one line.
- **W5** In the note, explain with the question's own numbers, not shorthand. Write "up to 10–20 there are only 7 students", not "it has not reached n/2".
- **W6** No marks, scores, grades, names or comparisons with others.

## Before sending
- **C1** Open every page as an image and read it.
- **C2** Check every question on the set appears once.
- **C3** Check no tag, box or formula is cut off or split.
