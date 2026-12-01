#!/usr/bin/env bash
# Vendors the three UI skills into .claude/skills/ so a Claude cloud session (which never installs
# plugins a repo declares) and any local checkout get the same skills with no per-machine setup.
# Where the repo also serves Copilot, its generated copies are refreshed from these sources at the end.
#
#   frontend-design        anthropics/claude-plugins-official  (Apache-2.0)
#   design-taste-frontend  Leonxlnx/taste-skill                (MIT)
#   impeccable             pbakaus/impeccable                  (Apache-2.0)
#
# To update, bump a ref below, run `scripts/vendor-ui-skills.sh`, review the diff and commit.
# Refs can be a tag or a full commit sha. Nothing is executed from the downloaded repos.
set -euo pipefail

FRONTEND_DESIGN_REF="f8c5e7a1dcb71b10cb74586224b5401f3de5db28"
TASTE_REF="v2.1.4"
IMPECCABLE_REF="skill-v4.7.0"

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dest="$root/.claude/skills"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# fetch <owner/repo> <ref> <dir>: shallow checkout of one ref (works for tags and shas on GitHub).
fetch() {
  git init -q "$3"
  git -C "$3" remote add origin "https://github.com/$1.git"
  git -C "$3" fetch -q --depth 1 origin "$2"
  git -C "$3" checkout -q FETCH_HEAD
}

# vendor <src dir> <skill name> [rsync args...]: replace .claude/skills/<name> with the source.
vendor() {
  local src="$1" name="$2"
  shift 2
  mkdir -p "$dest/$name"
  rsync -a --delete --exclude .git "$@" "$src/" "$dest/$name/"
  echo "vendored $name"
}

echo "==> frontend-design @ $FRONTEND_DESIGN_REF"
fetch anthropics/claude-plugins-official "$FRONTEND_DESIGN_REF" "$work/fd"
vendor "$work/fd/plugins/frontend-design/skills/frontend-design" frontend-design

echo "==> taste-skill @ $TASTE_REF"
fetch Leonxlnx/taste-skill "$TASTE_REF" "$work/taste"
# The skill's frontmatter name is design-taste-frontend, so the folder carries that name.
vendor "$work/taste/skills/taste-skill" design-taste-frontend
cp "$work/taste/LICENSE" "$dest/design-taste-frontend/LICENSE"

echo "==> impeccable @ $IMPECCABLE_REF"
fetch pbakaus/impeccable "$IMPECCABLE_REF" "$work/imp"
# scripts/bin holds a ~21 MB engine binary; the launcher downloads it to ~/.impeccable/bin on first run.
vendor "$work/imp/.claude/skills/impeccable" impeccable --exclude /scripts/bin

# Repos that also serve Copilot keep generated copies in .github/skills/; refresh them if so.
if [ -f "$root/scripts/sync-copilot-skills.mjs" ]; then
  node "$root/scripts/sync-copilot-skills.mjs"
fi
