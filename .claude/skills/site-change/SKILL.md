---
name: site-change
description: Change the site and open a pull request to development. Use when Piotr asks to change the look, content, behaviour or code of piotradamowicz.eu, or to add his own uncommitted edits.
---

# Site change

1. **Start from fresh `development`.** Fetch, then make a branch named after the change from `origin/development`. Uncommitted edits in the working tree are Piotr's: carry them over, and if they have nothing to do with the request, ask whether they go into this pull request.

2. **Make the change.** For the look, scenes, content or routing read `docs/spec.md` first. A change that goes against a **Decision** needs Piotr's consent, and the spec is updated in the same pull request. Content and interface texts change in both languages, or you tell Piotr which one is missing.

3. **Find what still assumes the old state.** Search `src`, `content`, `docs`, `AGENTS.md` and `README.md` for the old value, name or behaviour: tests, comments and documents. Done when every hit is updated or still true. New behaviour gets a test.

4. **Verify.** Run `npm run check`; everything must pass. If the change is visible, look at it in a browser too, on a desktop and a phone width, in both languages. If you could not look, say so in the report.

5. **Open the pull request.** Read the whole diff, stage files by name, commit, push, and run `gh pr create --base development`. The body says what changes and why, then how it was tested.

Stop at the open pull request and give Piotr the link, unless he asked for the merge or a release.
