# Verification

- 10,000 case seeds: exactly one culprit after all clues; each clue is necessary.
- 1,000 generated puzzle sets checked for correct arithmetic, cipher, and memory answers.
- Deterministic generation and corrupted-save recovery passed.
- Headless Edge: full case, wrong accusation, XP scoring, next case, reload/resume, and safely cancelled memory playback passed.
- Phone viewport 390x844: daily case, locked accusations before evidence, no horizontal overflow or JavaScript errors.
- Desktop and phone screenshots visually inspected. Screenshots are in test-results/.
- Browser tests passed again after the dependency update. Run npm run test:browser to repeat (requires Microsoft Edge).
- npm audit reports zero known vulnerabilities. A tar override fixes a transitive CLI development dependency.
- Capacitor Android project generated and assets synchronized.

These checks do not replace physical Android device testing or Google Play review. Procedural correctness does not guarantee long-term replay value; expand story and puzzle variety before commercial release.

Final Android build: assembleDebug and bundleRelease succeeded, including release vital lint. The branded releases/EVORA-test.apk passed apksigner verification. releases/EVORA-unsigned.aab is an unsigned release bundle. No Android device was attached, so on-device gameplay is not verified.

