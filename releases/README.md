# Android artifacts

EVORA-test.apk is a debug-signed test build, not a production release. Transfer it to your Android device for testing. It has not been tested on a physical phone.

EVORA-unsigned.aab is a compiled release bundle without your publisher signature. It cannot be installed directly and is not ready to upload as a signed production release. Use Android Studio to generate a signed bundle with your upload key after reviewing the package ID and release configuration.

See ../ANDROID-RELEASE.md for publishing steps. Never use the debug key for a production release.
