# Rohan Fredriksson: notes for working in this repo

A personal portfolio site: one Angular app at the repository root (`package.json`, `src/`, static assets in `public/`),
published to GitHub Pages. Routes are in `src/app/app.routes.ts`: the home page plus the Make Ten app pages
(`/make-ten`, its privacy policy and support pages).

## UI work
For any task that designs, builds, restyles, polishes or reviews UI (pages, components, layouts, SCSS, typography,
colour, motion, forms), load these three skills using your assistant's skill mechanism BEFORE writing or editing UI
code, and apply them together:
1. `frontend-design` for aesthetic direction and avoiding templated defaults.
2. `design-taste-frontend` for art direction and the anti-slop house style.
3. `impeccable` for craft, UX, hierarchy, accessibility and polish (its `audit`, `critique`, `polish` subcommands for
   reviews).

Where they conflict, follow the project's design system first ("Thoughtful Tools", `DESIGN.md`), then Impeccable for
UX and accessibility, then Taste for visuals. Skip all three for non-UI work.

Keep the incumbent look: refine it, don't replace it. Design tokens are the CSS custom properties in `src/styles.scss`;
use them rather than repeating raw hex values. The site is light-only (no dark mode).

After UI changes, verify in a real browser with the Playwright MCP tools:
- Run the app with `npm start` (serves on `http://localhost:4200/`).
- Load the page and take screenshots at a desktop width and a phone width (390px).
- Check the browser console, and fix whatever looks wrong.
- Check phone width at 125% and 150% text size too.

If the app can't run, say so; don't claim the change was verified.

Bundle: `ng build` warns above 500 kB initial (errors at 1 MB) and above 4 kB of styles per component (errors at 8 kB),
set in `angular.json`. Don't raise the budgets to silence a warning.

The skills are vendored in `.claude/skills/` (update with `scripts/vendor-ui-skills.sh`). Impeccable's design hooks
are in `.claude/settings.json`, and Playwright is configured in `.mcp.json`. The same tooling is used in the bigtwodle
repo and kept byte-identical; see "AI-assisted development" in `README.md`. If the automatic hooks are unavailable, run
`.claude/skills/impeccable/scripts/impeccable detect <changed-ui-path>...` yourself before finishing, and report any
checks that could not run.

## Workflow
- Branch off an up-to-date `master` and open PRs into `master`.
- Every push to `master` builds and deploys the site to GitHub Pages (`.github/workflows/deploy.yml`).
- Checks, run by hand: `npm test` (Karma, needs Chrome) and `npm run build`.
