---
name: cleanup
description: Delete merged git branches, locally and on GitHub. Use when Piotr asks to clean up branches, or as the last step of a release.
---

# Cleanup

1. If the current branch is merged and the working tree is clean, switch to `development`; the script keeps a branch that is checked out.
2. Run `npm run cleanup`. It deletes only branches that are fully merged, and brings the local `development` and `master` up to date.
3. Tell Piotr which branches went and which stayed, with the reason the script gives. A branch the script keeps is deleted only when he asks for that branch by name.
