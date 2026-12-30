#!/usr/bin/env bash
# Runs all tests. Needs build/site (see build-site.sh), a JDK, Google Chrome and playwright.
set -euo pipefail
cd "$(dirname "$0")"; T=$(mktemp -d)
javac -d "$T" app/android/src/za/k53ready/app/{Schedule,Download}.java tests/*.java 2>/dev/null
java -cp "$T" za.k53ready.app.ScheduleTest 2>/dev/null; java -cp "$T" za.k53ready.app.DownloadTest 2>/dev/null
node tests/app.test.mjs
