# Android release preparation

This project uses Capacitor to bundle the game locally. It does not need a hosted website. The current package ID is the placeholder `com.evora.afterhours`; choose your permanent unique ID before publishing.

## Build and test

1. Install Android Studio and the JDK/Android SDK required by the installed Capacitor version. Follow https://capacitorjs.com/docs/getting-started/environment-setup and https://capacitorjs.com/docs/android.
2. Run `npm install`, `npm run android:sync`, then `npm run android:open`.
3. In Android Studio, let Gradle sync, select an emulator or connected Android device, and Run. Test cold start, resume, rotation, small screens, sound, offline launch, all puzzles, save persistence, and the Android back button.
4. Set your application ID, versionCode/versionName, final launcher/adaptive icons, and target SDK. Verify the CURRENT Play target API requirement at https://developer.android.com/google/play/requirements/target-sdk. Do not assume generated defaults will remain sufficient.
5. Use Build > Generate Signed App Bundle / APK > Android App Bundle. Create and securely back up your upload key. Keep keystores and passwords out of version control. Enable Play App Signing during the Play Console flow.

## Play Console

Create your developer account and complete required identity/device verification. Upload the signed .aab to internal testing first. Complete Data safety, app access, ads declaration, content rating, target audience, privacy policy, and store listing using the actual release behavior.

New personal accounts may need a closed test before production access. Googleâ€™s current guidance is at https://support.google.com/googleplay/android-developer/answer/14151465. Review your accountâ€™s requirement directly before scheduling release.

Create a 512Ã—512 store icon, 1024Ã—500 feature graphic, and honest screenshots from the tested game. EVORA adaptive launcher and splash graphics are included; verify them on a device. The included SVG is a source design for store artwork. Do not advertise GTA-level graphics or infinitely unique authored stories.

## Privacy statement starting point

The current game does not transmit player information, use analytics, or integrate advertising. Progress and sound preference are stored locally on the device and removed when app data is cleared. This statement must be reviewed if you add any SDK, online service, ads, purchases, or telemetry. Add your publisher identity and a working contact address, then host a public privacy policy for the store listing.

An Android project is not a signed release. A production AAB, device QA, store artwork, final policy declarations, and Google review are separate required steps.

