---
name: publish-content
description: Create a lesson check (assessment) after a Maths topic is completed, and publish approved lessons, formula sheets or assessments to the study hub. Use whenever asked for an assessment, test, quiz or diagnostic on a finished topic, or to publish, release, push live or unpublish any page.
---

# Publish content

Read `CONTENT_RULES.md` and the naming table in `CONTENT_STRUCTURE.md` first.

## Creating a lesson check
1. Read the lesson it checks, the earlier lessons and existing checks, so questions are new and mix earlier topics.
2. Write `content/assessments/<subject>-<chapter>-<lesson-slug>.md`, copying the front matter and Instructions block of an existing check.
3. Default: 5 questions, about 30 minutes. Apply D7 (80/20): 4 of 5 from the textbook or past papers that the lesson's Practice does not already use, each with its source in `source=`, and 1 original challenge, last, as `source="Challenge"`. Add no marks labels (C5). If the unused sourced pool is too small, say so to the owner.
4. Write the answer key **outside the repository** and give it to the owner privately. The repo is public.
5. Run `review-maths-content`.

## Publishing
1. Show the owner the content and wait for a clear yes. Approval covers what was shown; show changes again.
2. Remove `draft: true` if present, and make sure `publishDate` (if any) is not in the future, or the page will not be built.
3. If Hugo is available, build with `hugo --gc --minify`. If it is not, or installing it is refused, do not work around it; say the local build was skipped.
4. Check `git status` so only intended files go in: no keys or source PDFs.
5. Commit to `main` and push. If rejected, fetch and rebase; never force-push.
6. Confirm the deploy with `gh run list -L 1`, then check the live page. If you cannot open it, ask the owner to check it on a phone.

## Unpublishing
Add `draft: true`, commit and push, with the owner's approval. The text stays visible in the public repo history.
