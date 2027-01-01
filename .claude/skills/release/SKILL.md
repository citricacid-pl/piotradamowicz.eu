---
name: release
description: Release development to production.
disable-model-invocation: true
---

# Release

Piotr starting this skill is his consent to merge this release to `master`, which deploys it. The rules for the branch and the merge are in `AGENTS.md`, "Branches and deployment".

1. **See what goes out.** Run `npm run release:check`. If there is nothing to release, say so and stop. If the working tree has changes or there is an open pull request to `development`, ask Piotr whether they belong in this release; those that do go through the `site-change` skill and get merged to `development` first.

2. **Check the exact code.** Switch to `development`, fast-forward it to `origin/development`, and run `npm run check`. Everything must pass. A fix goes to `development` through its own pull request, then start again from step 1.

3. **Look for new example content.** `git diff origin/master origin/development -- content | grep -E '^\+.*example"?: true'`. Ask Piotr only if it prints something: example content that is already on `master` has his consent.

4. **Open the release pull request** with the commands from `AGENTS.md`, titled `Release v<date>`. The body says what changes for a visitor, with the numbers of the pull requests. Wait for `release-guard` to pass (`gh pr checks --watch`; the check appears a few seconds after the pull request).

5. **Merge and watch the deployment.** `gh pr merge <number> --merge`, then find the run of `main.yml` for the merge commit and follow it with `gh run watch <id> --exit-status`. If it fails, show Piotr the failing step and stop.

6. **Check the live site.** With `curl`, in parallel: each kind of page this release changed, in both languages, contains the change, and https://piotradamowicz.eu/arti still gives the game (200 after redirects).

7. **Clean up** with the `cleanup` skill.

Report the version, the link to the pull request, what you saw on the live site, and anything that did not work.
