#!/bin/sh
# Runs the type check, the tests and the build at the same time (npm run check).
# Prints the output only of the parts that failed.
logs=$(mktemp -d)
trap 'rm -rf "$logs"' EXIT

npm run typecheck > "$logs/typecheck" 2>&1 & typecheck=$!
npm test -- --run > "$logs/tests" 2>&1 & tests=$!
npm run build > "$logs/build" 2>&1 & build=$!

failed=0
report() {
  if wait "$2"; then
    echo "ok      $1"
  else
    echo "FAILED  $1"
    cat "$logs/$1"
    failed=1
  fi
}
report typecheck "$typecheck"
report tests "$tests"
report build "$build"

# The server keeps a separate game in www/arti, which an upload must not overwrite.
if [ -e build/arti ]; then
  echo "FAILED  build contains arti"
  failed=1
fi
exit "$failed"
