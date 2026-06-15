#!/usr/bin/env bash
# Strip EXIF metadata (GPS, camera model) from images before commit.
# Requires exiftool: sudo apt install libimage-exiftool-perl
set -euo pipefail

if ! command -v exiftool >/dev/null 2>&1; then
  echo "[strip-exif] exiftool not installed; skipping (see README)."
  exit 0
fi

TARGET="${1:-public/images}"

if [[ ! -d "$TARGET" ]]; then
  echo "[strip-exif] directory not found: $TARGET"
  exit 1
fi

find "$TARGET" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname '*.png' \) -print0 |
  while IFS= read -r -d '' file; do
    exiftool -overwrite_original -all= "$file"
    echo "[strip-exif] stripped: $file"
  done
