# Lesson structure: building blocks

Every topic page, in every subject, follows the same fixed set of blocks, so the learner always knows what kind of thing they are reading. The other content rules are in [CONTENT_RULES.md](CONTENT_RULES.md).

| Level | Markdown | Meaning |
|---|---|---|
| Topic | `## Topic 1: Title` (numbered per chapter, Maths and Physical Science alike) | One topic. Followed by a `.source-line` ("Used in: ..."). |
| Section | `### Concept`, `### Real-life examples`, `### Practice` | Always these three, in this order. |
| Lead | plain paragraph, no label | Optional single paragraph at the start of Concept. Never numbered. |
| Core idea | `#### 1. Name` | A term or rule the learner must know. Numbered, restarts at 1 in each topic. Only parallel ideas get numbers. |
| Support block | `##### Name` (label style) | Helps a core idea but is not one: Side by side, How to tell, How to classify, Worked example. Never numbered. |
| Callout | `{{< callout type="chapter" >}}` | "Why it matters in Chapter N": the link to the textbook chapter. Also `tip` (Good to know), `mistake`, `formula`. |

Inside a block:

- **Bullets** are for unordered examples or facts.
- **Numbered lists** are only for ordered steps (worked examples).
- **Tables** are for comparisons or look-up data.
- **Diagrams** go right after the core idea they show, inside `<figure class="diagram">`. One idea per diagram. Never one combined picture for several ideas.
- Never start a paragraph with a bold number such as `**3. Name.**`. Use a heading.

# No duplicate or redundant content (all subjects)

This applies to every lesson, formula sheet and assessment, in every subject.

- **One question, once per chapter.** A question appears only once across a chapter's diagnostic, worked examples, practice, lesson checks and whole-chapter check. It is the same question if it uses the same data or asks the same thing in the same words, even when another source prints it or another method is asked for. This applies to everything published after 2 January 2027; Statistics and Probability stay as they are.
- **One question per skill.** Each practice question must test something no other question on the page tests. Two questions are duplicates when they ask the same thing with different numbers or wording (for example, "P(E) = 0.05, find P(not E)" and "P(E) = 0.3, find P(not E)").
- **Keep one, credit the rest.** When the textbook and past papers ask the same question, keep one copy and name the other sources in its `source` line, for example `source="Exercise 14.1 Q4 · also 2024 paper Q12"`. Prefer the past-paper version when the wording is the same, since that is the exam format.
- **Keep only the new parts.** When a question overlaps only partly with one already on the page, keep just the parts that are new and say so in the source line ("parts not covered above").
- **No repeat of the worked example.** A question already solved as a worked example in the Concept section does not appear again under Practice.
- **Say each fact once.** Don't restate a rule, definition or tip that the page already gave. Refer back to it instead.
- **Check the whole chapter, not just one page.** Before publishing, read every Practice block on the page together, then compare its questions with the chapter's other lessons and checks, and remove repeats.

# Naming assessments

Name every assessment after the lesson it checks, never with a number such as "Check 2".

| Field | Pattern | Example |
| --- | --- | --- |
| File name | `content/assessments/<subject>-<chapter>-<lesson-slug>.md` | `maths-ch14-complements-and-bounds.md` |
| `title` | `<Lesson name>: diagnostic check` | Complements & bounds: diagnostic check |
| `navTitle`, `linkTitle` | `<Chapter topic>: <Lesson name>` | Probability: Complements & bounds |
| `crumb` | `<Lesson name>` | Complements & bounds |
| `weight` | higher than every check already published | 210 |

The site lists checks newest first, by `weight`, and groups them in the contents list by the `<subject>-<chapter>` part of the file name.

When a check also covers earlier lessons, it is still named after the latest lesson; say in the `lead` which lessons it covers.
