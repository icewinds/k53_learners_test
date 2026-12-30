# K53 Ready

A daily study app for the South African K53 learner's licence test (Code 2, light motor vehicle).

- **Use it in a browser:** https://icewinds.github.io/k53_learners_test/
- **Android app (with daily reminders):** https://icewinds.github.io/k53_learners_test/k53-ready.apk

It has 25 lessons, 161 road signs, 39 signals and markings, 549 practice questions, mock tests in the real format (28 rules, 28 signs, 8 controls), a daily plan that counts down to the test date, spaced review, streaks and progress tracking. Everything is stored on the phone.

This is a study aid, not an official app. The questions are not the official test questions.

## Layout

| Path | What it is |
| --- | --- |
| `app/assets` | The app's screens, lessons, questions and signs, used by both versions |
| `app/android` | The Android part: reminders, storage, updates |
| `web` | Files only the browser version needs |
| `tests`, `test.sh` | Tests |
| `version.json` | Version number and release note |

## Release a new version

1. Change the app. Only add questions to the end of a list, because saved progress uses their position.
2. Raise `code` by 1 in `version.json`, and set `name` and `notes`. Learners see the notes.
3. Run `./build-apk.sh`, `./build-site.sh` and `./test.sh`.
4. Publish `build/site` to the `gh-pages` branch.

Installed apps compare their version with `version.json` on the site and offer the update. Every release must be signed with the same key, or phones will refuse it. The key is kept outside this repository. Never commit it.

## Credits

Sign drawings: [@road-signs/za](https://www.npmjs.com/package/@road-signs/za) (MIT), from Wikimedia Commons. Font: Overpass (SIL OFL 1.1). Icons: Material Design Icons (Apache 2.0). Content follows the NaTIS learner's manuals and the National Road Traffic Regulations.
