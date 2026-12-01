# Lesson structure: building blocks

Every Physical Science topic page follows the same fixed set of blocks, so the learner always knows what kind of thing they are reading.

| Level | Markdown | Meaning |
|---|---|---|
| Topic | `## P1 · Title` | One topic. Followed by a `.source-line` ("Used in: ..."). |
| Section | `### Concept`, `### Real-life examples`, `### Practice` | Always these three, in this order. |
| Lead | plain paragraph, no label | Optional single paragraph at the start of Concept. Never numbered. |
| Core idea | `#### 1. Name` | A term or rule the learner must know. Numbered, restarts at 1 in each topic. Only parallel ideas get numbers. |
| Support block | `##### Name` (label style) | Helps a core idea but is not one: Side by side, How to tell, How to classify, Worked example. Never numbered. |
| Callout | `{{< callout type="chapter" >}}` | "Why it matters in Chapter 1": the link to the textbook chapter. Also `tip` (Good to know), `mistake`, `formula`. |

Inside a block:

- **Bullets** are for unordered examples or facts.
- **Numbered lists** are only for ordered steps (worked examples).
- **Tables** are for comparisons or look-up data.
- **Diagrams** go right after the core idea they show, inside `<figure class="diagram">`. One idea per diagram. Never one combined picture for several ideas.
- Never start a paragraph with a bold number such as `**3. Name.**`. Use a heading.
