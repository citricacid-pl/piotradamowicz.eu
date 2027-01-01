#!/bin/sh
# Deletes merged branches, locally and on GitHub (npm run cleanup, or npm run cleanup -- --dry-run).
# A branch goes only if all its commits are on development or master, it has a merged pull request
# and no open one, and it is not checked out. Every other branch is listed with the reason it stays.
set -e

dry_run=
case "$1" in
  '') ;;
  --dry-run) dry_run=1 ;;
  *) echo "Usage: cleanup-branches.sh [--dry-run]" >&2; exit 2 ;;
esac

git fetch --quiet --prune origin
prs=$(gh pr list --state all --limit 1000 --json headRefName,state,isCrossRepository \
  --jq '.[] | select(.isCrossRepository | not) | .state + " " + .headRefName')

has_pr() { printf '%s\n' "$prs" | grep -Fqx "$1 $2"; }

# Prints why the branch $1 with the tip $2 has to stay, or nothing if it can go.
reason_to_stay() {
  if ! git merge-base --is-ancestor "$2" origin/development &&
     ! git merge-base --is-ancestor "$2" origin/master; then
    echo "has unmerged commits"
  elif has_pr OPEN "$1"; then
    echo "has an open pull request"
  elif ! has_pr MERGED "$1"; then
    echo "has no merged pull request"
  fi
}

for name in $(git for-each-ref --format='%(refname:lstrip=2)' refs/heads); do
  case "$name" in development | master) continue ;; esac
  tip=$(git rev-parse "refs/heads/$name")
  reason=$(reason_to_stay "$name" "$tip")
  if [ -z "$reason" ] && [ -n "$(git for-each-ref --format='%(worktreepath)' "refs/heads/$name")" ]; then
    reason="is checked out"
  fi
  if [ -n "$reason" ]; then
    echo "kept     local   $name: $reason"
  else
    [ -n "$dry_run" ] || git branch --quiet -D "$name"
    echo "${dry_run:+would be }deleted  local   $name ($tip)"
  fi
done

for name in $(git for-each-ref --format='%(refname:lstrip=3)' refs/remotes/origin); do
  case "$name" in development | master | HEAD) continue ;; esac
  tip=$(git rev-parse "refs/remotes/origin/$name")
  reason=$(reason_to_stay "$name" "$tip")
  if [ -n "$reason" ]; then
    echo "kept     GitHub  $name: $reason"
  else
    # The lease refuses to delete a branch that got new commits in the meantime.
    [ -n "$dry_run" ] || git push --quiet --force-with-lease="refs/heads/$name:$tip" origin ":refs/heads/$name"
    echo "${dry_run:+would be }deleted  GitHub  $name ($tip)"
  fi
done

[ -z "$dry_run" ] || exit 0
current=$(git branch --show-current)
for name in development master; do
  if [ "$current" = "$name" ]; then
    git merge --quiet --ff-only "origin/$name" || echo "not updated: $name"
  else
    git fetch --quiet origin "$name:$name" || echo "not updated: $name"
  fi
done
