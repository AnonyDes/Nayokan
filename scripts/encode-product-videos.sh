#!/usr/bin/env bash
# Encodes the product showcase clips for the web.
#   usage:  scripts/encode-product-videos.sh <folder with the original WhatsApp videos> [clip name]
#   output: public/assets/video/products/<name>.mp4 (H.264, faststart) + <name>.webp poster
# The originals are not kept in the repo (about 45 MB). Loops are silent; clips
# listed in WITH_AUDIO keep their sound and are shown with player controls.
set -euo pipefail

SRC="${1:?usage: $0 <source folder>}"
OUT="public/assets/video/products"
mkdir -p "$OUT"

# name|source file (without "WhatsApp Video 2026-11-25 at " and ".mp4")
CLIPS=(
  "namacs-class|3.51.19 PM (1)"
  "namacs-team|3.51.19 PM"
  "namacs-class-wide|3.51.20 PM"
  "namacs-laying|3.51.21 PM (1)"
  "namacs-stacking|3.51.21 PM"
  "namacs-digging|3.51.22 PM (1)"
  "namacs-press-loading|3.51.22 PM (2)"
  "namacs-press-line|3.51.22 PM"
  "namacs-mixing|3.51.23 PM"
  "namacs-wheelbarrow|3.51.24 PM (1)"
  "namacs-stock|3.51.24 PM (2)"
  "namacs-site-walk|3.51.24 PM (3)"
  "namacs-screening|3.51.24 PM (4)"
  "namacs-cement|3.51.24 PM"
  "agri-maize-beans|3.51.53 PM"
)
WITH_AUDIO=" namacs-team "
# Clips with black bars baked in (found with ffmpeg cropdetect).
declare -A CROP=( [agri-maize-beans]="crop=576:836:0:94," )
ONLY="${2:-}" # optional: encode just this clip name

for entry in "${CLIPS[@]}"; do
  name="${entry%%|*}"
  [[ -n "$ONLY" && "$name" != "$ONLY" ]] && continue
  file="$SRC/WhatsApp Video 2026-11-25 at ${entry#*|}.mp4"
  # Short side 480 px whatever the orientation (the WhatsApp sources are already
  # compressed; larger adds bytes, not detail); even dimensions for H.264.
  scale="${CROP[$name]:-}scale='if(gt(iw,ih),-2,480)':'if(gt(iw,ih),480,-2)',fps=30"
  if [[ "$WITH_AUDIO" == *" $name "* ]]; then audio=(-c:a aac -b:a 96k -ac 1); else audio=(-an); fi
  ffmpeg -v error -y -i "$file" -vf "$scale" -c:v libx264 -preset slow -crf 31 -profile:v high -pix_fmt yuv420p \
    -movflags +faststart "${audio[@]}" "$OUT/$name.mp4"
  ffmpeg -v error -y -ss 1 -i "$file" -frames:v 1 -vf "$scale" -c:v libwebp -quality 74 "$OUT/$name.webp"
  dims=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0:s=x "$OUT/$name.mp4")
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/$name.mp4")
  printf '%-22s %-9s %5.1fs %5s KB\n' "$name" "$dims" "$dur" "$(( $(stat -c %s "$OUT/$name.mp4") / 1024 ))"
done
du -sh "$OUT"
