#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
dest="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"
mkdir -p "$dest/mods" "$dest/themes" "$dest/layouts"
cp -R mods/sidebar-spaces mods/sidebar-agents mods/sidebar-workspace-status \
  mods/pane-header mods/sheet-tabs-mine "$dest/mods/"
for file in themes/one-half-dark.json layouts/main-mine.json layouts/terminals-one-half-dark.json; do
  if [ ! -e "$dest/$file" ]; then
    cp "$file" "$dest/$file"
  fi
done
