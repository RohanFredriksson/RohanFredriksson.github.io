# AngularPreview

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.31.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## AI-assisted development

[AGENTS.md](./AGENTS.md) is the rulebook, and [CLAUDE.md](./CLAUDE.md) imports it for Claude Code. Open the repository
root so the assistant finds them. The UI direction is in [DESIGN.md](./DESIGN.md).

The setup is the same as bigtwodle's (its `RUNBOOK.md`, section 8), without Copilot. These files are kept byte-identical
in both repos. Change them in bigtwodle and copy them here unchanged:
`.claude/skills/`, `.claude/settings.json`, `.mcp.json`, `scripts/vendor-ui-skills.sh`, `scripts/playwright-mcp.sh`,
`scripts/cloud-session-start.sh`. Only AGENTS.md and DESIGN.md are this repo's own.

- **Skills:** `frontend-design`, `design-taste-frontend` and `impeccable` are vendored at pinned versions in
  `.claude/skills/`. To upgrade, bump the refs in `scripts/vendor-ui-skills.sh` in bigtwodle, run it there, and copy
  `.claude/skills/` across. Impeccable's engine binary (`scripts/bin/`) is downloaded on first use and is git-ignored.
- **Design hooks:** `.claude/settings.json` runs Impeccable's detector at session start, after each Edit/Write, and as a
  deeper pass when a turn stops. The commands defer to a user-level Impeccable install if you have one. Locally, warm
  the engine once before relying on the short hook timeouts:
  `.claude/skills/impeccable/scripts/impeccable engine-probe`.
- **Browser:** `.mcp.json` starts the Playwright MCP through `scripts/playwright-mcp.sh`. It is headed locally, and
  headless without a sandbox in a Claude cloud session. On a display-less local host, set
  `PLAYWRIGHT_MCP_HEADLESS=true`.
- **Claude Code on the web:** `scripts/cloud-session-start.sh` runs at session start. It runs `npm ci` at the
  repository root, then installs Chromium and warms Impeccable's engine. Locally it does nothing. A failed step is
  reported and the session still starts. Re-run it by hand with
  `CLAUDE_CODE_REMOTE=true bash scripts/cloud-session-start.sh`.
  The cloud environment's network access must allow `cdn.playwright.dev`, `playwright.download.prss.microsoft.com`,
  `playwright.azureedge.net` and `impeccable.style` (Custom, keeping the default list). If bigtwodle's sessions run in
  the same environment, these hosts are already allowed.

To check for drift against bigtwodle, run this from the folder that holds both checkouts:

```bash
for p in .claude/skills .claude/settings.json .mcp.json scripts/vendor-ui-skills.sh scripts/playwright-mcp.sh \
  scripts/cloud-session-start.sh; do diff -r -x bin "bigtwodle/$p" "RohanFredriksson.github.io/$p"; done
```
