# Content rules

The single source of rules for this site. The skills in `.claude/skills/` read this file, so change a rule here and nowhere else.

Page layout, duplicate questions and assessment naming are in [CONTENT_STRUCTURE.md](CONTENT_STRUCTURE.md).

General rules apply to every subject. The skills cover **Mathematics only** for now.

## General (all subjects)

### Sources
- **A1** The textbook is the primary source. Lessons follow textbook order.
- **A2** Past papers (2025, 2026) and the 2027 blueprint decide how deep to go on each topic.
- **A3** Internet material may only add explanations, examples, analogies and memory aids, never new syllabus.
- **A4** If a source disagrees with the textbook, follow the textbook and flag it. Flag suspected textbook errors too.
- **A5** Use official or educational sources, note the links for the owner (not on learner pages), and rewrite in your own words.

### Writing
- **B1** English only.
- **B2** Assume the learner remembers nothing from earlier classes.
- **B3** Explain properly, keep pages light, and use mental models and memory aids.
- **B4** Say each fact once.
- **B5** Use short sentences and everyday words. Define a term the first time it appears.
- **B6** One new idea at a time: plain meaning, then example, then formula.

### Pages
- **C1** One structure for all subjects, as set out in CONTENT_STRUCTURE.md.
- **C2** One hand-built diagram (SVG or HTML) directly under the idea it shows. No stock or AI images.
- **C3** No day numbers, study timings, re-test dates or solutions on learner pages. "AP SSC, 2026–27" appears in the footer only.
- **C4** Pages must read well on a phone.
- **C5** No marks labels on learner pages for checks or practice: no marks per question, no totals and no bonus marks. Answers are judged by [EVALUATION_RULES.md](EVALUATION_RULES.md).

### Publishing
- **F1** Nothing goes live without the owner's approval.
- **F2** Commit straight to `main`. No branches.
- **F3** After publishing, confirm the deploy succeeded and check the live page on a phone.
- **F4** This repository is public. Never commit answer keys, textbooks or question-paper files.

## Mathematics

### Lessons
- **M1** Worked answers show each step (for probability: total outcomes, favourable outcomes, fraction).
- **M2** Use the textbook's notation and method. Give fractions in simplest form.
- **M3** Formulas are collected on the chapter's formula sheet, at the end.
- **M4** Practice questions come only from the textbook and past papers, quoted in full with their source.

### Lesson checks
- **D1** Each lesson gets a short, tough check that needs application and mixes in earlier topics.
- **D2** Original questions are allowed only in the challenge slot (D7), or when no unused textbook or past-paper question is left. Tell the owner when that happens.
- **D3** A check may include **one challenge question** that goes beyond what was taught. It stays within the syllabus, builds on known ideas, is labelled "Challenge" and comes last. Explain its method after the learner has tried.
- **D4** Every other question tests only what has been taught.
- **D5** State the time. Do not state marks (C5).
- **D6** Answer keys stay private.
- **D7** The 80/20 rule: in every check, 4 of every 5 questions come from the textbook or past papers, and 1 of every 5 is an original question from outside the lesson that stretches the learner (this is the D3 challenge). No question may already appear anywhere else in the chapter (D8). Each carries its source. If fewer unused sourced questions remain, use all that exist, fill the rest with original questions, and tell the owner.
- **D8** No question is repeated within a chapter, as set out under "One question, once per chapter" in CONTENT_STRUCTURE.md. Before writing a chapter, share the textbook and past-paper questions out between practice, lesson checks and the whole-chapter check, and hold some past-paper questions back for the whole-chapter check.

### Review
- **E1** Trace every fact and practice question to its source.
- **E2** Solve every question and worked example independently.
- **E3** Check for out-of-syllabus content, untaught terms or methods, and repeats anywhere in the chapter (D8). The labelled challenge question may use an untaught method.
- **E4** Report each finding as **blocker** (wrong or misleading, or breaks a rule) or **improvement**.
- **E5** Review is a separate pass from writing.

## Open
- Confirm that the 2024-25 textbooks still match the 2027 exam syllabus.
- Older Maths lessons use bold numbered paragraphs and still need moving to the structure in CONTENT_STRUCTURE.md.
