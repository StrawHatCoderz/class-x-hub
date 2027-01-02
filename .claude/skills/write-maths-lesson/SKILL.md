---
name: write-maths-lesson
description: Draft or rewrite a Class X AP SSC Maths lesson for the study hub from the textbook and past papers, with limited internet additions. Use whenever asked to write, draft, add, expand or restructure a Maths lesson, topic, chapter or formula sheet, even if the request only names a topic ("do the next lesson in statistics").
---

# Write a Maths lesson

Read `CONTENT_RULES.md` and `CONTENT_STRUCTURE.md` at the repo root first. They are the rules; this file is the order of work. Read one existing lesson under `content/maths/` for front matter and shortcodes.

## 1. Get the sources
You need the textbook chapter, the 2025 and 2026 papers and the 2027 blueprint. They are not in this repo. Ask for the exam-prep folder or the files.

Scanned PDFs often extract badly: render pages with `pdftoppm` and read the images. If a source is missing or unreadable, say which and stop. Do not fill the gap from memory, because an invented "textbook" question looks exactly like a real one.

## 2. Plan the chapter slice
List, in textbook order, the ideas this lesson covers, the textbook questions for each, and past-paper questions with year and marks. Use the marks to decide depth (A2). Give each question one place in the chapter: this lesson's practice, a check, or the whole-chapter check (D8). If the chapter has no such list yet, make it for the whole chapter first. Show this plan if the scope is unclear.

## 3. Write
- One file per lesson in `content/maths/chNN-name/`, following the neighbouring files' names and front matter. Keep `draft: true`.
- Each topic: Concept, Real-life examples, Practice.
- Practice uses the question shortcode, quoted in full:

      {{< question n="1" source="Exercise 14.1 Q14" >}}
      Question text
      {{< /question >}}

- Use the internet only for explanations, analogies, examples and memory aids (A3–A5). Keep a list of links for the owner.
- Draw diagrams as SVG or HTML under the idea they show. Check existing shortcodes in `layouts/shortcodes/` before making a new one.
- A new formula goes on the chapter's formula sheet (M3).

## 4. Hand over
Run the `review-maths-content` skill on the draft and fix its blockers. Then give the owner the draft, the links used, and anything flagged. Do not commit, push or remove `draft: true` until the owner approves.
