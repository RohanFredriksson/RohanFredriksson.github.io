---
name: Rohan Fredriksson
description: A software engineer's portfolio of games, graphics, and thoughtful tools.
colors:
  night: "#101517"
  night-raised: "#1b2225"
  paper: "#fbfafe"
  white: "#ffffff"
  mist: "#f6f7f7"
  linen: "#efeae1"
  ink: "#101517"
  slate: "#253035"
  graphite: "#414b53"
  muted: "#55606a"
  purple: "#9b5de5"
  plum: "#67517c"
  plum-deep: "#49365c"
  lilac-wash: "#f2eff6"
  pink: "#f15bb5"
  blue: "#00bbf9"
  teal: "#00f5d4"
typography:
  display:
    fontFamily: "Lora, serif"
    fontSize: "min(max(3rem, 7vw), 6rem, 12.5vw)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Lora, serif"
    fontSize: "clamp(2rem, 1.5rem + 1.6vw, 2.75rem)"
    fontWeight: 500
  title:
    fontFamily: "Lora, serif"
    fontSize: "1.5rem"
    fontWeight: 500
  lead:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.6rem)"
    fontWeight: 400
  body-large:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "0.8em"
    fontWeight: 600
    letterSpacing: "0.04em"
  nav:
    fontFamily: "Lora, serif"
    fontSize: "1rem"
rounded:
  rule: "2px"
  base: "8px"
  pill: "999px"
spacing:
  tag-gap: "8px"
  actions-gap: "16px"
  card-gap: "24px"
  card-padding: "22px"
  section-y: "clamp(64px, 9vw, 112px)"
  container-max: "1180px"
  header-height: "64px"
components:
  project-card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "{spacing.card-padding}"
  project-tag:
    backgroundColor: "{colors.lilac-wash}"
    textColor: "{colors.plum-deep}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  project-link:
    textColor: "{colors.slate}"
  site-header:
    backgroundColor: "{colors.night}"
    height: "{spacing.header-height}"
---

# Design System: Rohan Fredriksson

## Overview

**Creative North Star: "Thoughtful Tools"**

The site is the portfolio of an engineer who builds "games, graphics, and thoughtful tools" with "an eye for craft and
design", and it should look like one of those tools: considered, finished, and out of the way of the work. A dark night
front door (the sticky header and the hero) gives way to light paper sections where the projects sit in flat, clearly
framed cards. The colour lives in the project artwork, which wakes up on hover, and in a single four-colour gradient
used as a thin rule or underline.

Components are tactile and confident: underlined text links rather than buttons, cards with a firm hairline
edge, pill tags, and links whose arrow nudges when you reach for them. Nothing floats or glows; the craft shows in
small, exact responses to the pointer.

Every page is light-only (there is no dark mode); the dark bands are fixed parts of the layout, not a theme.

**Key Characteristics:**
- Night header, hero and footer framing light paper content sections.
- Lora for names, headings and navigation; Inter for everything you read.
- One brand gradient (purple, pink, blue, teal), used only as a thin line.
- Flat surfaces separated by tone and hairline borders, not shadows.
- Project artwork is the loudest thing on the page.

## Colors

A near-black night and soft paper neutrals, with purple as the one interactive accent and a four-colour gradient held
back for thin lines.

### Primary
- **Signal Purple** (#9b5de5, `--purple`): the interactive accent. Hover state of the wordmark, the contact links and
  project-link hover colour, focus rings and text selection. Also the first stop of the brand gradient.

### Secondary
- **Muted Plum** (#67517c, `--plum`): project eyebrows and the project-link arrow; the quiet, readable version of purple
  on light surfaces.
- **Deep Plum** (#49365c) on **Lilac Wash** (#f2eff6): the project tag pills.

### Tertiary
- **Brand Gradient** (`--brand-gradient`: linear-gradient(90deg, #9b5de5, #f15bb5, #00bbf9, #00f5d4)): Signal Purple,
  **Hot Pink** (#f15bb5), **Electric Blue** (#00bbf9) and **Aqua Teal** (#00f5d4). Used only as the 2px nav-link
  underline (on hover, and under the current section). The pink, blue and teal stops have no other use.

### Neutral
- **Night** (#101517, `--bg-dark`, also `--ink`): page background, header, hero, footer, project artwork backdrop, and
  the closing Contact band.
- **Night Raised** (#1b2225, `--night-raised`): the backdrop behind artwork tiles on Night while they load.
- **Paper** (#fbfafe, `--paper`): the hero name, and the home page's base background.
- **White** (#ffffff, `--white`): the About band and project cards.
- **Mist** (#f6f7f7, `--mist`): the Projects band.
- **Linen** (#efeae1): retired; Contact is now part of the Night footer.
- **Slate** (#253035): project-link text.
- **Graphite** (#414b53, `--graphite`): project descriptions and the About tool lists.
- **Muted** (#55606a, `--muted`): declared for secondary text; not used yet.
- On Night, text is Paper for names and headings, and white at set opacities held in tokens: `--on-night-text` (0.72:
  nav links, tile titles, secondary copy), `--on-night-muted` (0.66: tagline, footer role, hints), `--on-night-rule`
  (0.35: link underlines), `--on-night-border` (0.45, 3.6:1: control borders) and `--on-night-border-hover` (0.7).
  Hairlines on light surfaces are Night at 0.12 (card border) and 0.1 (card footer rule). Text links are underlined at
  a 5px offset until hover turns the underline solid. Links in bars and footers are at least 44px tall.

### Named Rules
**The Thin Line Rule.** The brand gradient only ever draws a line (a rule or an underline, 4px at most). Never fill a
surface or set text in it.

**The One Accent Rule.** Interactive colour is Signal Purple (Muted Plum where it must carry white text), and only on
hover, focus or selection. Every other colour
on a page belongs to the project artwork.

## Typography

**Display Font:** Lora (with serif)
**Body Font:** Inter (with Segoe UI, Roboto, Helvetica Neue and system sans fallbacks)

**Character:** a bookish serif for names and headings against a neutral, highly legible sans for reading. Lora carries
the personal voice; Inter stays out of its way.

### Hierarchy
- **Display** (Lora 500, min(max(3rem, 7vw), 6rem, 12.5vw), line-height 1.02, -0.015em): the hero name only, the
  page's one `h1`. The vw cap keeps it on screen at large text sizes.
- **Headline** (Lora 500, clamp(2rem, 1.5rem + 1.6vw, 2.75rem), line-height 1.1): section headings (`.section-title`,
  `h2`: "About me", "Projects"). Contact's question is an `h2` in Lora 500 at clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem),
  white 0.72, and its LinkedIn and GitHub links are set at clamp(2.5rem, 1.6rem + 4vw, 5rem) as the band's display type.
- **Title** (Lora 500, 1.5rem): project card names (`h3`).
- **Lead** (Inter 400, clamp(1.25rem, 2vw, 1.6rem)): the hero role line.
- **Weights:** Lora loads at 500 and Inter at 400 and 600; nothing asks for a weight that isn't loaded.
- **Body** (Inter 400, 1rem, line-height 1.65): project descriptions. Section copy (About, the Projects intro) is
  1.125rem, capped at 60ch. Hero tagline is clamp(1rem, 1.3vw, 1.125rem) at line-height 1.6, capped at 44ch. All sizes
  are in rem so they follow the reader's text size. The Make Ten pages still use the older fluid `.content` size.
- **Label** (Inter 600, 0.8em, 0.04em, uppercase): project eyebrows.
- **Nav** (Lora, 1rem; the wordmark 1.125rem 500): header links and the wordmark, and the footer name.

### Named Rules
**The Serif Speaks Rule.** Lora is for names, headings and navigation (the large Contact links count as navigation).
Paragraphs, buttons, tags and labels are Inter.

## Layout

A single long home page of full-width bands (hero, About, Projects, then Contact and the footer as one Night band), each with its own background
tone, under a 64px sticky header. Every band, the header and the footer centre their content in the same 1180px column
with 6vw side padding (`.section-inner`), so everything shares one left edge. Bands are clamp(64px, 9vw, 112px) tall
above and below. The hero and About split into 5/7 or 7/5 columns from 900px.

The project grid is one column, two from 700px and three from 1100px, with 24px gaps. Cards stretch to equal height and
push their tags and links to the bottom so rows line up. The hero is as tall as its content: the name full width, then
the intro beside a 3-column grid of project artwork tiles that link to their cards. Breakpoints in use: 600px (header
wordmark), 700px, 768/769px (Make Ten pages), 900px, 1100px.

The Make Ten pages (`/make-ten`, `/make-ten/support`, `/make-ten/privacy-policy`) use the same column. Each opens with
a Night `.page-intro` band (the Make Ten nav, a `.page-title` `h1` in Lora at clamp(2.5rem, 1.8rem + 3vw, 4.5rem), and a
`.page-lede`), followed by a White `.doc` band of long-form text capped at 68ch (Inter 1.0625rem, line-height 1.7;
`h2` in Lora 500 at 1.5rem). Each page has its own tab title.

## Elevation & Depth

Flat. Depth comes from tonal bands and hairline card borders, not shadows. There are no shadows or glows anywhere; the
change of band tone is the seam.

### Named Rules
**The Flat Card Rule.** Cards and buttons never lift. A hover changes colour, an arrow, or the artwork, never elevation.

## Shapes

One gently rounded corner everywhere (8px, `--radius`): buttons, project cards and the hero artwork tiles. Pills (999px)
are reserved for tags. Project artwork is square (aspect-ratio 1) and clipped to the card.

## Components

### Buttons
There are no buttons on the site; actions are links.
- **Text links:** Inter 600, underlined at a 5px offset in a faint tone that turns solid on hover.
- **Contact links:** Lora display size on Night, Paper text with a faint 0.04em underline; hover turns them Signal
  Purple with a solid underline. Colour transitions at 0.2s ease.

### Chips (project tags)
- **Style:** Deep Plum text on Lilac Wash, pill radius, 5px 10px padding, 0.76em.
- **State:** static labels, no interaction.

### Cards / Containers (project cards)
- **Corner Style:** 8px, with the artwork clipped inside.
- **Background:** White, square Night artwork panel on top.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px Night at 0.12; a 0.1 hairline separates the links footer.
- **Internal Padding:** 22px.

### Navigation
- **Style:** sticky Night bar, 64px tall, no border. A plain Lora wordmark on the left; Lora section links (real `#id`
  anchors) on the right.
- **States:** links go from white 0.72 to Paper on hover while a 2px brand-gradient underline grows from the left
  (0.25s). The section under the header keeps the underline and gets `aria-current`. The wordmark turns Signal Purple
  on hover.
- **Home page:** the wordmark stays hidden while the hero name is on screen, then fades in; below 600px it is not shown
  on the home page at all. Other pages always show it.

### Footer and Contact
Night band in the shared column. On the home page (`<app-footer [contact]="true">`) it is the Contact section
(`id="contact"`): the question "Working on something, or just want to connect?", then LinkedIn and GitHub as large Lora
links, then a bottom line "Rohan Fredriksson, software engineer in Sydney" (name in Lora, the rest Inter at white 0.66).
On other pages it is only that bottom line, with LinkedIn and GitHub as small text links on the right. The site shows no
email address; the Make Ten support and privacy pages give rohan.fredriksson.developer@gmail.com for support.

### Make Ten nav
A row of small Inter links at the top of each Make Ten page's Night band: Solver, Support, Privacy, and App Store
(external, with ↗). The current page is Paper with the brand-gradient underline and `aria-current="page"`.

### Make Ten solver
The carriage-number field is a large Lora input (clamp(2.5rem, 2rem + 2.4vw, 3.75rem), tabular figures, 0.12em
tracking), sized from the digit count so four digits always fit, with an `--on-night-border` edge and no placeholder,
under a visible "Carriage number" label. Focus shows the global purple outline only. It accepts only digits: input is
filtered and trimmed to four on every keystroke and paste, and "Enter all four digits." appears only after leaving the
field part-way. The answer is set in Lora at clamp(1.75rem, 1.4rem + 1.6vw, 2.75rem), written with ×, ÷ and − and only
the brackets that change its meaning (`formatExpression`), in a polite live region that keeps its height. Beside it,
the app's artwork and an App Store link; on phones the artwork sits to the left of the app text.

### Contents list
Long documents open with a Mist panel (8px radius) listing their sections, in two columns from 700px.

### Hover artwork (signature)
Each project card, and each artwork tile in the hero, shows a still frame that cross-fades (0.4s) to its animation (GIF, WebP or muted looping video) on
hover, while the image scales to 1.03 over 0.6s (no scale with reduced motion). The still sets the size; the animation
covers it. Animations download only on the first hover, so touch devices never fetch them, and the cross-fade waits
until the animation has loaded or started playing. Use MP4 (H.264) for photographic animation, lossless animated WebP
for pixel art and flat colour, and WebP or JPEG stills; GIF is not used. Stills on the first screen load eagerly
(`[lazy]="false"`), the rest lazily.

### Project links
Slate Inter 600 links with an arrow in Muted Plum (↗ for external, → for on-site). On hover or focus the text turns
Signal Purple and the arrow nudges up-right by 2px/-1px.

## Do's and Don'ts

### Do:
- **Do** use the CSS custom properties in `src/styles.scss` (`--purple`, `--bg-dark`, `--paper`, `--radius`,
  `--brand-gradient`) rather than repeating their hex values.
- **Do** keep the 8px radius on new buttons, cards and controls.
- **Do** keep hover responses small and exact: a colour change, an arrow nudge, the gradient underline, the artwork
  waking up.
- **Do** let a new section be its own full-width band with its own tone, inside `.section-inner` with a
  `.section-title` heading.

### Don't:
- **Don't** fill a surface or set text in the brand gradient (The Thin Line Rule).
- **Don't** add drop shadows or lift cards on hover (The Flat Card Rule).
- **Don't** introduce a second interactive accent beside Signal Purple.
- **Don't** set paragraphs or buttons in Lora.
