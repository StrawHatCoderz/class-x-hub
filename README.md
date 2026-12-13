# Class X Study Hub

Daily lessons, practice questions and formulas for Class X AP SSC, published as a static site with [Hugo](https://gohugo.io/) on GitHub Pages.

Launch content: **Mathematics · Ch 14 Probability**, starting with the overview and the first lesson. Solutions are not published.

## Writing content

Rules are in [CONTENT_RULES.md](CONTENT_RULES.md) and page layout in [CONTENT_STRUCTURE.md](CONTENT_STRUCTURE.md). Claude Code skills in `.claude/skills/` cover Maths:

| Skill | Use it to |
| --- | --- |
| `write-maths-lesson` | Draft a lesson from the textbook and past papers |
| `review-maths-content` | Check a lesson or assessment against the rules |
| `publish-content` | Create a lesson check, and publish approved content |

## How lessons go live

Each lesson page has a `publishDate`. Pages dated in the future are not built, and they don't appear in the menu, on Home or in search. The GitHub Actions workflow rebuilds the site every day at 18:05 IST, so a page goes live at the first rebuild after its `publishDate` without anyone pushing a change.

| Page | Status |
| --- | --- |
| Overview, *Outcomes & the formula* | Live since Mon 30 Nov |
| *Complements & bounds*, *Playing cards*, *Collections & coins*, *Two dice* | Held back (`draft: true`), released by hand |
| Formula sheet | Held back (`draft: true`) |

To release a held-back page, remove its `draft: true` line and push; it goes live on that push (as long as its `publishDate` has passed). To hold a lesson back, move its `publishDate` later or add `draft: true`. To publish the formula sheet, remove `draft: true` from `content/maths/ch14-probability/formulas.md`.

Pages never show day numbers, study timings or test dates; those stay in this README and the teaching plan.

## Run it locally

```bash
npm i -g hugo-extended@0.140.2   # or install Hugo extended 0.140+ any other way
hugo server                       # http://localhost:1313, published pages only
hugo server --buildFuture         # also shows days that are not live yet
```

Search needs the Pagefind index, which only exists after a full build:

```bash
hugo && npx pagefind --site public && npx serve public
```

## Where things are

| Path | What it holds |
| --- | --- |
| `content/maths/ch14-probability/` | Overview (`_index.md`), `day-1.md` … `day-5.md`, `formulas.md` |
| `data/ch14.yaml` | Formula-sheet data (rules, counts, two-dice sums) |
| `assets/css/tokens.css` | Colours, type and spacing, copied from the Figma variables |
| `assets/css/site.css` | Layout and components; breakpoints at 768 px and 1200 px |
| `assets/js/site.js` | Menu drawer, On-this-page highlight |
| `layouts/` | Page templates and shortcodes: `callout`, `question`, `lesson-list`, `rules`, `counts`, `sum-chart`, `chapter-list` |
| `static/fonts/` | Literata, Public Sans, JetBrains Mono (woff2, Latin subset, SIL OFL) |
| `qa-evidence/` | ECC finish-gate evidence: screenshots at 390×844 and 1440×900, Lighthouse report, `evidence.json` |

## Adding a chapter

1. Add `content/maths/chNN-name/_index.md`, then one Markdown file per lesson with a `weight` (order) and `publishDate`.
2. For a formula sheet, add `data/chNN.yaml` like `data/ch14.yaml` and set `schedule: "chNN"` in the chapter's `_index.md`.
3. The sidebar, Home and the overview's lesson list pick the pages up automatically.

Write practice questions with the shortcode:

```
{{< question n="1" source="Exercise 14.1 Q14" >}}
Question text…
{{< /question >}}
```

## Checks run before launch

- axe-core (WCAG 2.1 AA + best practice): no violations on every page at 1440 and 390 wide.
- Lighthouse mobile, Day 3: performance 99, accessibility 100, best practices 100, SEO 100.
- No sideways page scrolling at 390 px; tables and the day strip scroll inside their own boxes.
- Keyboard: skip link, menu drawer opens with Enter and closes with Esc, focus returns to the menu button.
- ECC `frontend-design-direction` evidence record passes `check-evidence.js`.
- ECC anti-slop list: no gradients, glass, blobs or purple defaults; no oversized hero; no cards in cards; 4 px radius; three typefaces with distinct jobs.

## Deploy

1. Create a public GitHub repo and push this folder to `main`.
2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push and daily at 18:05 IST.
