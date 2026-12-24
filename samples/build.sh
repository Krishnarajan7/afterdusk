#!/usr/bin/env bash
set -euo pipefail

# Build every package
for dir in packages/*; do
  if [[ -f "$dir/package.json" ]]; then
    echo "Building ${dir##*/}"
    (cd "$dir" && npm run build) || exit 1
  fi
done
