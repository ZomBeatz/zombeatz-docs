#!/usr/bin/env bash
# Pull each product's changelog into the guide as its "What's new" page (run before building).
# It comes from the latest published release, not from main, so a version that is still building or
# being checked doesn't show up early. Betas and drafts don't count as the latest release.
# A failed lookup or download keeps the copy already in the repository.
set -euo pipefail
cd "$(dirname "$0")/.."
fetch() {
  local repo="$1" out="$2" product="$3" latest tag tmp
  # github.com/<repo>/releases/latest redirects to .../releases/tag/<tag>
  latest="$(curl -fsSL -o /dev/null -w '%{url_effective}' "https://github.com/ZomBeatz/$repo/releases/latest")" || latest=""
  tag="${latest##*/releases/tag/}"
  if [ -z "$latest" ] || [ "$tag" = "$latest" ]; then
    echo "$product: no published release found, keeping the copy in the repository"
    return 0
  fi
  tmp="$(mktemp)"
  if curl -fsSL "https://raw.githubusercontent.com/ZomBeatz/$repo/$tag/CHANGELOG.md" -o "$tmp"; then
    {
      printf -- '---\ndescription: "What'"'"'s new in each version of %s: new features, changes and fixes, newest first."\n---\n\n' "$product"
      sed '1s/^# Changelog$/# What'"'"'s new/' "$tmp"
      printf '\n---\n\nDownloads for every version are on the [releases page](https://github.com/ZomBeatz/%s/releases).\n' "$repo"
    } > "$out"
    echo "$product: What's new from $tag"
  else
    echo "$product: couldn't download the changelog for $tag, keeping the copy in the repository"
  fi
  rm -f "$tmp"
}
fetch Zomello site/zomello/whats-new.md Zomello
fetch Zoms_MRP site/mrp/whats-new.md "Zom's MRP"
fetch zoms-modzilla site/modzilla/whats-new.md "Zom's Modzilla"
