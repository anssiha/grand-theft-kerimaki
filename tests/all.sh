#!/bin/bash
# Runs every headless test suite. Exit code is non-zero if any suite fails.
cd "$(dirname "$0")/.."
fail=0
for t in tests/*.js; do
  case "$t" in */harness.js) continue;; esac
  out=$(node "$t" 2>&1); code=$?
  echo "$(basename "$t" .js): $(echo "$out" | tail -1)"
  if [ $code -ne 0 ]; then fail=1; echo "$out" | grep -E "^FAIL|Error" | head -10; fi
done
exit $fail
