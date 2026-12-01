#!/usr/bin/env bash
# Starts the Playwright MCP server (see .mcp.json). Locally it behaves exactly like
# `npx -y @playwright/mcp@latest` (headed browser). A Claude cloud session has no display and runs as
# root, where Chromium refuses to start with its sandbox on, so it gets headless and no sandbox.
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then
  export PLAYWRIGHT_MCP_HEADLESS=true PLAYWRIGHT_MCP_SANDBOX=false
fi

exec npx -y @playwright/mcp@latest "$@"
