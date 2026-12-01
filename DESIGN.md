---
name: Rohan Fredriksson
description: A software engineer's portfolio of games, graphics, and thoughtful tools.
colors:
  night: "#101517"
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
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Lora, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "calc(25px + 0.390625vw)"
    fontWeight: 300
  title:
    fontFamily: "Lora, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 300
  lead:
    fontFamily: "Inter, Segoe UI, Roboto, Helvetica Neue, sans-serif"
    fontSize: "clamp(1.25rem, 2.5vw, 1.8rem)"
    fontWeight: 400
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
    fontSize: "clamp(0.95rem, 2vw, 1.05rem)"
rounded:
  rule: "2px"
  base: "8px"
  pill: "999px"
spacing:
  tag-gap: "8px"
  actions-gap: "16px"
  card-gap: "24px"
  card-padding: "22px"
  section-y: "60px"
  projects-y: "72px"
  container-max: "1180px"
  header-height: "64px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "12px 26px"
  button-primary-hover:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "12px 26px"
  button-secondary-hover:
    textColor: "{colors.purple}"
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
  brand-mark:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    size: "34px"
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

Components are tactile and confident: solid buttons with a clear filled and outlined pair, cards with a firm hairline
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
- **Signal Purple** (#9b5de5, `--purple`): the interactive accent. Hover state of both buttons, the brand-name and
  project-link hover colour, and the fill of the "RF" brand mark. Also the first stop of the brand gradient.

### Secondary
- **Muted Plum** (#67517c): project eyebrows and the project-link arrow; the quiet, readable version of purple on light
  surfaces.
- **Deep Plum** (#49365c) on **Lilac Wash** (#f2eff6): the project tag pills.

### Tertiary
- **Brand Gradient** (`--brand-gradient`: linear-gradient(90deg, #9b5de5, #f15bb5, #00bbf9, #00f5d4)): Signal Purple,
  **Hot Pink** (#f15bb5), **Electric Blue** (#00bbf9) and **Aqua Teal** (#00f5d4). Used only as the 4px hero rule and
  the 2px nav-link hover underline. The pink, blue and teal stops have no other use.

### Neutral
- **Night** (#101517, `--bg-dark`, also `--ink`): page background, header, hero, footer, project artwork backdrop, and
  primary-button text.
- **Paper** (#fbfafe, `--paper`): the hero name, and the home page's base background.
- **White** (#ffffff): the About band, project cards, and the primary button.
- **Mist** (#f6f7f7): the Projects band.
- **Linen** (#efeae1): the Contact band, a warm full stop before the footer.
- **Slate** (#253035): project-link text, and the background of the About section's technology badges.
- **Graphite** (#414b53): project description text.
- **Muted** (#55606a, `--muted`): declared for secondary text; not used yet.
- On Night, text is white at set opacities: 0.82 (role line), 0.78 (nav links), 0.7 (eyebrow), 0.6 (tagline). Hairlines
  are Night at 0.12 (card border) and 0.1 (card footer rule), or white at 0.07 (header) and 0.28 (secondary button).

### Named Rules
**The Thin Line Rule.** The brand gradient only ever draws a line (a rule or an underline, 4px at most). Never fill a
surface or set text in it.

**The One Accent Rule.** Interactive colour is Signal Purple, and only on hover or as the brand mark. Every other colour
on a page belongs to the project artwork.

## Typography

**Display Font:** Lora (with serif)
**Body Font:** Inter (with Segoe UI, Roboto, Helvetica Neue and system sans fallbacks)

**Character:** a bookish serif for names and headings against a neutral, highly legible sans for reading. Lora carries
the personal voice; Inter stays out of its way.

### Hierarchy
- **Display** (Lora 500, clamp(3rem, 7vw, 6rem), line-height 1.02, -0.01em): the hero name only.
- **Hero eyebrow** (Lora italic, clamp(1rem, 2vw, 1.3rem)): the line above the name.
- **Headline** (Lora 300, calc(25px + 0.390625vw)): section headings (`h1`: "About me", "Projects").
- **Title** (Lora 300, 1.5rem): project card names (`h2`).
- **Lead** (Inter 400, clamp(1.25rem, 2.5vw, 1.8rem)): the hero role line.
- **Body** (Inter 400, 1rem, line-height 1.65): project descriptions and section copy. Hero tagline is
  clamp(1rem, 1.6vw, 1.2rem) at line-height 1.6, capped at 60ch. The About and Contact bands use the older fluid
  `.content` size (calc(15px + 0.390625vw) on phones, calc(10px + 0.390625vw) above 768px).
- **Label** (Inter 600, 0.8em, 0.04em, uppercase): project eyebrows.
- **Nav** (Lora, clamp(0.95rem, 2vw, 1.05rem)): header links and the brand name.

### Named Rules
**The Serif Speaks Rule.** Lora is for names, headings and navigation. Paragraphs, buttons, tags and labels are Inter.

## Layout

A single long home page of full-width bands (hero, About, Projects, Contact, footer), each with its own background
tone, under a 64px sticky header. Newer bands centre their content in a 1180px container with 6vw side padding; the
older About and Contact bands use `.content` margins of 5vw on phones and 20vw from 769px.

The project grid is one column, two from 700px and three from 1100px, with 24px gaps. Cards stretch to equal height and
push their tags and links to the bottom so rows line up. The hero is at least 74vh tall with 148px top and 104px bottom
padding. Breakpoints in use: 470px and 480px (footer and brand name collapse), 700px, 768/769px, 1100px.

The Make Ten pages (`/make-ten`, its privacy policy and support pages) reuse the header, footer and `.content` column
patterns.

## Elevation & Depth

Flat. Depth comes from tonal bands and hairline borders, not shadows. The only shadow is a faint inset at the top of
each section (`box-shadow: inset 0 5px 5px -5px rgba(0, 0, 0, 0.1)`) that marks the seam between bands. The hero adds
two soft radial glows of purple (0.2) and teal (0.12) on Night for atmosphere.

### Named Rules
**The Flat Card Rule.** Cards and buttons never lift. A hover changes colour, an arrow, or the artwork, never elevation.

## Shapes

One gently rounded corner everywhere (8px, `--radius`): buttons, project cards and the brand mark. Pills (999px) are
reserved for tags; the hero rule has a 2px radius. Project artwork is square (aspect-ratio 1) and clipped to the card.

## Components

### Buttons
Tactile and confident: a solid filled button and an outlined partner, sized for a thumb.
- **Shape:** gently rounded (8px).
- **Primary:** White fill and border, Night text, Inter 600 at 1rem, 12px 26px padding.
- **Hover:** Primary fills Signal Purple with white text; Secondary's border and text turn Signal Purple. Colour
  transitions at 0.2s ease.
- **Secondary:** transparent with a white 0.28 border and white text; used beside Primary on Night.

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
- **Style:** sticky Night bar, 64px tall, white 0.07 bottom hairline. "RF" brand mark (34px Signal Purple square) and
  Lora brand name on the left; Lora section links on the right.
- **States:** links go from white 0.78 to white on hover while a 2px brand-gradient underline grows from the left
  (0.25s). The brand name turns Signal Purple on hover.
- **Mobile:** the brand name hides below 480px; the links stay.

### Hover artwork (signature)
Each project card shows a still frame that cross-fades (0.4s) to its animation (GIF, WebP or muted looping video) on
hover, while the image scales to 1.03 over 0.6s. The still sets the size; the animation covers it.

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
- **Do** let a new section be its own full-width band with its own tone, separated by the inset seam.

### Don't:
- **Don't** fill a surface or set text in the brand gradient (The Thin Line Rule).
- **Don't** add drop shadows or lift cards on hover (The Flat Card Rule).
- **Don't** introduce a second interactive accent beside Signal Purple.
- **Don't** set paragraphs or buttons in Lora.
