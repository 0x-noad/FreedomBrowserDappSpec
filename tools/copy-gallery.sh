#!/bin/sh
# Copies the reference implementation's surface gallery into mocks/.
# usage: tools/copy-gallery.sh <path to the fork's docs/dapps-gallery>
# mocks/ is a copy and is never edited by hand; NOTICE.md there is this
# repository's own and is kept.
set -eu
src="${1:?usage: tools/copy-gallery.sh <gallery folder>}"
here="$(cd "$(dirname "$0")/.." && pwd)"
[ -f "$src/index.json" ] || { echo "no index.json in $src" >&2; exit 1; }
mkdir -p "$here/mocks"
rsync -a --delete --exclude NOTICE.md --exclude .DS_Store "$src"/ "$here/mocks"/
echo "copied $(find "$here/mocks" -name '*.html' | wc -l | tr -d ' ') pages into mocks/"
