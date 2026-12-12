#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

sdk="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-}}"
build_tools="${CLUBE_ANDROID_BUILD_TOOLS:-${sdk:+$sdk/build-tools/35.0.0}}"
platform="${CLUBE_ANDROID_PLATFORM:-${sdk:+$sdk/platforms/android-35/android.jar}}"
if [[ ! -x "$build_tools/aapt2" || ! -f "$platform" ]]; then
  echo "Instale Android SDK Platform 35 e Build Tools 35.0.0 e defina ANDROID_SDK_ROOT." >&2
  exit 1
fi

site="$root/build/android-site"
package="$root/build/android-package"
apk="$root/build/Clube-do-Saber.apk"
signing="$root/android/.signing"
mkdir -p "$site" "$package/assets/site" "$package/res/drawable-nodpi" "$package/classes" "$signing"
chmod 700 "$signing"

# A API e os redirecionamentos antigos continuam disponíveis na versão web.
rsync -a --delete --exclude=node_modules --exclude=.next --exclude=out \
  --exclude=app/api --exclude=app/play --exclude=app/instalar \
  app components data public types utils package.json next.config.ts tsconfig.json postcss.config.mjs "$site/"
ln -sfn "$root/node_modules" "$site/node_modules"
(cd "$site" && CLUBE_ANDROID_BUILD=1 NEXT_TELEMETRY_DISABLED=1 npm run build -- --webpack)

rsync -a --delete "$site/out/" "$package/assets/site/"
cp public/app-icons/icon-192.png "$package/res/drawable-nodpi/app_icon.png"
"$build_tools/aapt2" compile --dir "$package/res" -o "$package/resources.zip"
"$build_tools/aapt2" link -I "$platform" --manifest android/AndroidManifest.xml \
  -o "$package/unsigned.apk" "$package/resources.zip"

javac --release 8 -encoding UTF-8 -classpath "$platform" -d "$package/classes" android/MainActivity.java
cd "$package/classes"
jar cf "$package/bytecode.jar" br
cd "$package"
"$build_tools/d8" --min-api 26 --lib "$platform" --output "$package" "$package/bytecode.jar"
zip -q -X -r unsigned.apk classes.dex assets
"$build_tools/zipalign" -f 4 unsigned.apk aligned.apk

# Guarde a mesma chave para atualizar o APK no aparelho sem perder o progresso.
password="$signing/password"
keystore="$signing/clube-do-saber.p12"
if [[ ! -f "$keystore" ]]; then
  (umask 077; openssl rand -hex 24 > "$password")
  keytool -genkeypair -keystore "$keystore" -storetype PKCS12 -storepass:file "$password" \
    -alias clube-do-saber -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=Clube do Saber"
fi
chmod 600 "$keystore" "$password"
"$build_tools/apksigner" sign --ks "$keystore" --ks-pass "file:$password" \
  --ks-key-alias clube-do-saber --v4-signing-enabled false --out "$apk" aligned.apk
"$build_tools/apksigner" verify --verbose "$apk"
"$build_tools/zipalign" -c 4 "$apk"
printf 'APK: %s\n' "$apk"
