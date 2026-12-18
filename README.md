# EVORA: After Hours

> **Bad alibis. Good instincts.**


EVORA began with a childhood-sized idea: *what if I could make my own game?* I did not have a studio, a warehouse of artists, or a giant production budget. I had curiosity, a laptop, and an AI collaborator. With GPT helping turn sketches of ideas into working systems, that first idea became a real playable mystery game.

This repository is the honest first chapter of that journey: an offline, mobile-friendly detective game set in a neon city where everyone has an alibi and at least one of them is extremely online.

## Play it

- **Browser:** double-click [`PLAY-EVORA.cmd`](PLAY-EVORA.cmd), or run `npm start` and open `http://localhost:4173`.
- **Android test build:** **[⬇️ Download EVORA APK directly](https://github.com/Uday-deshmukh1/EVORA--THE-GAME/raw/main/releases/EVORA-test.apk?download=1)** · [open APK file page](https://github.com/Uday-deshmukh1/EVORA--THE-GAME/blob/main/releases/EVORA-test.apk). On mobile, tap the direct download link and choose Download/Open when Android asks. It is debug-signed for testing and has not been tested on a physical device yet.

The browser version is completely offline after it loads. There are no accounts, analytics, advertisements, purchases, or remote assets. Progress is saved on the device.

## Download the Android game

If the big link above does not start automatically on your phone, open the APK file page and tap the download icon in the file viewer. The direct URL points to the binary itself, not the source-code ZIP.

## The night shift

You are the newest detective in EVORA’s Offline Detective Division. A spotlight vanishes from a rooftop launch party. The witness statement is encrypted. The security camera has lost its next frame. Somewhere under the city, a getaway route is blinking one symbol at a time.

Visit three locations, solve three different puzzles, collect the evidence, compare it with four suspect profiles, and accuse the one person whose story survives every clue. The suspects are funny, overconfident, and very committed to explaining themselves.


## What is generated

Every case is seeded and reproducible. The game remixes story premises, suspect identities, outfits, vehicles, alibis, arithmetic sequences, Caesar ciphers, and memory routes. Every case has one logically provable culprit, and every clue is necessary to identify them. Career cases continue without manually authoring a level file; the daily case changes at midnight UTC.

The current release is a stylized isometric 2.5D prototype. “Infinite levels” means automatic case generation, not infinitely unique authored stories. The next chapters can add more districts, art, audio, social play, and deeper investigations.

## Build and verify

    npm ci
    npx playwright install chromium
    npm test
    npm run test:browser
    npm run build

The automated checks cover 10,000 generated cases, puzzle answers, save recovery, a complete desktop playthrough, reload/resume, wrong accusations, XP scoring, mobile layout, and locked suspect accusations. See [`VERIFICATION.md`](VERIFICATION.md) for the evidence.

## Android and Play Store

The Capacitor Android project is in [`android/`](android/). Use [`ANDROID-RELEASE.md`](ANDROID-RELEASE.md) for the signed App Bundle workflow, package ID, target SDK, testing, privacy, store listing, and Google Play requirements.

The included [`releases/EVORA-unsigned.aab`](releases/EVORA-unsigned.aab) is compiled but unsigned. It needs your upload key before Play Console submission. Never publish the debug APK as the production release.

## Credits

Concept, direction, testing, and persistence: **Uday Deshmukh**.

Built with HTML, CSS, JavaScript, Canvas, Capacitor, and a lot of late-night detective energy—with GPT as a development collaborator.

This is an early build, shared openly so the next chapter can be better than the first.

## Source map

| Path | Responsibility |
| --- | --- |
| `src/engine.js` | Seeded case generation and puzzle rules |
| `src/app.js` | Player interaction, progress and interface state |
| `src/city.js` | Canvas city presentation |
| `src/style.css` | Desktop and mobile layout |
| `scripts/serve.mjs` | Local browser server |
| `scripts/build.mjs` | Browser build preparation |
| `tests/engine.test.mjs` | Case generation and game-rule regression tests |
| `tests/browser.mjs` | Browser playthrough and layout checks |
| `android/` | Capacitor Android wrapper |

Browser-test screenshots are generated locally under `test-results/`, which is ignored by Git. Run the browser checks to create them; repository documentation does not depend on those untracked images.
