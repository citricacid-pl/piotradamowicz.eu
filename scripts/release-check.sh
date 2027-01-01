#!/bin/sh
# Shows what is on development but not yet released to master (npm run release:check).
# Compares files, not commits: release merge commits exist only on master and do not matter here.
set -e

git fetch --quiet origin master development

if git diff --quiet origin/master origin/development; then
  echo "Nothing to release: master and development have the same files."
  exit 0
fi

echo "Commits waiting for a release:"
git --no-pager log --no-merges --oneline origin/master..origin/development
echo
echo "Changed files:"
git --no-pager diff --stat origin/master origin/development
