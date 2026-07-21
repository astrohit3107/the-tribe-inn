#!/usr/bin/env bash
#
# Recompress everything in public/images to a sane size for the web.
#
# Source files come off Wikimedia/Unsplash at up to ~2 MB each, which bloats the
# repo for no benefit: Next.js re-encodes to AVIF/WebP at request time anyway,
# so the original only needs to be large enough to downscale from cleanly.
#
# Caps the long edge at 2000px and re-encodes JPEG at quality 68. Uses `sips`,
# which ships with macOS — no extra dependencies.
#
# Usage: ./scripts/optimise-images.sh
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)/public/images"
[ -d "$DIR" ] || { echo "no such directory: $DIR" >&2; exit 1; }

before=$(du -sk "$DIR" | cut -f1)
count=0

for f in "$DIR"/*.jpg; do
  [ -e "$f" ] || continue
  sips -Z 2000 -s format jpeg -s formatOptions 68 "$f" --out "$f" >/dev/null 2>&1 || {
    echo "  ! failed: $(basename "$f")" >&2
    continue
  }
  count=$((count + 1))
done

after=$(du -sk "$DIR" | cut -f1)
echo "optimised $count images"
echo "$((before / 1024)) MB -> $((after / 1024)) MB (saved $(( (before - after) / 1024 )) MB)"
