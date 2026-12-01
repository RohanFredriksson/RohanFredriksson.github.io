#!/usr/bin/env bash
# SessionStart hook (.claude/settings.json). In a Claude cloud session it makes the UI tooling ready
# before the first prompt: project dependencies, the Playwright browser, and Impeccable's engine.
# Locally (CLAUDE_CODE_REMOTE unset) it does nothing. Every step is idempotent and a failed step is
# reported but never blocks the session.
set -uo pipefail

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

step() {
  local name="$1"
  shift
  if "$@"; then
    echo "cloud-session-start: $name ok"
  else
    echo "cloud-session-start: $name FAILED (continuing; see RUNBOOK.md 'Cloud sessions')" >&2
  fi
}

# npm ci in each npm project at the root or one folder down (a package.json beside its lock), so the
# same script serves a workspaces monorepo (the root) and a repo of separate apps (frontend/, cdk/...).
install_deps() {
  local lock dir stamp want ok=0
  for lock in package-lock.json */package-lock.json; do
    dir="$(dirname "$lock")"
    [ -f "$lock" ] && [ -f "$dir/package.json" ] || continue
    stamp="$dir/node_modules/.lock-hash"
    want="$(sha256sum "$lock" | cut -d' ' -f1)"
    [ -d "$dir/node_modules" ] && [ "$(cat "$stamp" 2>/dev/null)" = "$want" ] && continue
    if (cd "$dir" && npm ci --no-audit --no-fund); then
      echo "$want" >"$stamp"
    else
      echo "cloud-session-start: npm ci failed in $dir" >&2
      ok=1
    fi
  done
  return "$ok"
}

install_browser() {
  # Skip when a Chromium is already in the cache (the snapshot keeps it between sessions).
  ls "${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}"/chromium-* >/dev/null 2>&1 && return 0
  # The MCP's own installer, so the browser revision always matches the MCP version that will run.
  npx -y @playwright/mcp@latest install-browser --with-deps chromium
}

warm_impeccable() {
  # The design hook has a 5 s timeout; the launcher downloads its engine on first run, so do it here.
  "$root/.claude/skills/impeccable/scripts/impeccable" engine-probe >/dev/null
}

step "npm ci" install_deps
step "playwright chromium" install_browser
step "impeccable engine" warm_impeccable
exit 0
