#!/usr/bin/env bash
# Exports every app and store icon from the vector logo. Needs ImageMagick with librsvg.
set -euo pipefail
cd "$(dirname "$0")/.."

logo=public/favicon.svg
res=android/app/src/main/res
master=$(mktemp --suffix=.png)
trap 'rm -f "$master"' EXIT
magick -background none -density 1200 "$logo" -trim +repage "$master"

# icon <size> <logo percent> <output>: the logo centred on an opaque white square.
icon() {
  magick "$master" -resize "$(($1 * $2 / 100))x$(($1 * $2 / 100))" \
    -background white -gravity center -extent "${1}x${1}" \
    -alpha remove -alpha off -strip -depth 8 "PNG24:$3"
}

# launcher <size> <mask drawing> <output>: the same icon cut to a shape.
launcher() {
  magick "$master" -resize "$(($1 * 66 / 100))x$(($1 * 66 / 100))" \
    -background white -gravity center -extent "${1}x${1}" \
    \( -size "${1}x${1}" xc:black -fill white -draw "$2" \) \
    -alpha off -compose CopyOpacity -composite -strip -depth 8 "PNG32:$3"
}

icon 1024 70 ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png
icon 1024 70 assets/icon-only.png
icon 512 70 public/icons/icon-512.png
icon 192 70 public/icons/icon-192.png
icon 180 70 public/icons/apple-touch-icon.png
icon 64 70 public/icons/icon-64.png

mkdir -p store-assets
magick public/icons/icon-512.png -strip "PNG32:store-assets/google-play-icon-512.png"
cp ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png store-assets/app-store-icon-1024.png

for entry in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do
  size=${entry#*:} dir="$res/mipmap-${entry%:*}"
  edge=$((size - 1)) corner=$((size * 18 / 100)) half=$((size / 2))
  launcher "$size" "roundrectangle 0,0 $edge,$edge $corner,$corner" "$dir/ic_launcher.png"
  launcher "$size" "circle $half,$half $half,0" "$dir/ic_launcher_round.png"
done
