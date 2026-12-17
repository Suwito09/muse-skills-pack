#!/usr/bin/env bash
# Install semua skill dari repo ini ke folder custom-skills Muse.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/skills" && pwd)"
DEST="${MUSE_CUSTOM_SKILLS:-$HOME/workspace/custom-skills}"
mkdir -p "$DEST"
for d in "$SRC"/*/; do
  name="$(basename "$d")"
  rm -rf "$DEST/$name"
  cp -R "$d" "$DEST/$name"
  echo "installed: $name"
done
for f in "$SRC"/*.md; do
  [ -e "$f" ] && cp "$f" "$DEST/" && echo "installed: $(basename "$f")"
done
echo "Selesai. Skill terpasang di $DEST"
