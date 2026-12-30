#!/usr/bin/env bash
# Builds, signs and checks the Android app without Android Studio.
# Ubuntu: apt install default-jdk aapt apksigner zipalign dalvik-exchange
# K53_KEYSTORE and K53_KEYPASS must point to the signing key, which is not in this repository.
set -euo pipefail
cd "$(dirname "$0")"
VERSION_CODE=$(python3 -c "import json;print(json.load(open('version.json'))['code'])"); VERSION_NAME=$(python3 -c "import json;print(json.load(open('version.json'))['name'])")
OUT=${OUT:-build}; A=app/android; mkdir -p "$OUT"; rm -rf "$OUT"/{gen,cls,res.zip,classes.dex,*.apk}; mkdir -p "$OUT"/{gen,cls}
JAR=${ANDROID_JAR:-$OUT/android-14.jar}
[ -f "$JAR" ] || curl -fsSL -o "$JAR" https://repo1.maven.org/maven2/org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar
aapt2 compile --dir $A/res -o "$OUT/res.zip"
aapt2 link -I "$JAR" --manifest $A/AndroidManifest.xml -A app/assets --java "$OUT/gen" --min-sdk-version 24 --target-sdk-version 34 \
  --version-code "$VERSION_CODE" --version-name "$VERSION_NAME" -o "$OUT/base.apk" "$OUT/res.zip"
javac -nowarn --release 8 -classpath "$JAR" -d "$OUT/cls" $(find $A/src "$OUT/gen" -name '*.java') 2>&1 | { grep -vE '^Picked up|warning' || true; }
dalvik-exchange --dex --min-sdk-version=24 --output="$OUT/classes.dex" "$OUT/cls"
(cd "$OUT" && zip -q base.apk classes.dex)
zipalign -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"
apksigner sign --ks "$K53_KEYSTORE" --ks-pass env:K53_KEYPASS --min-sdk-version 24 --out "$OUT/k53-ready.apk" "$OUT/aligned.apk"
apksigner verify --verbose --min-sdk-version 24 "$OUT/k53-ready.apk" 2>/dev/null | grep -E "Verifies|v[23] scheme"
ls -l "$OUT/k53-ready.apk"
