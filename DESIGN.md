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
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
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

Components are tactile and confident: one solid button beside underlined text links, cards with a firm hairline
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
  project-link hover colour, focus rings and text selection. Also the first stop of the brand gradient.

### Secondary
- **Muted Plum** (#67517c, `--plum`): project eyebrows, the project-link arrow, and the primary button's hover fill;
  the quiet, readable version of purple on light surfaces.
- **Deep Plum** (#49365c) on **Lilac Wash** (#f2eff6): the project tag pills.

### Tertiary
- **Brand Gradient** (`--brand-gradient`: linear-gradient(90deg, #9b5de5, #f15bb5, #00bbf9, #00f5d4)): Signal Purple,
  **Hot Pink** (#f15bb5), **Electric Blue** (#00bbf9) and **Aqua Teal** (#00f5d4). Used only as the 2px nav-link
  underline (on hover, and under the current section). The pink, blue and teal stops have no other use.

### Neutral
- **Night** (#101517, `--bg-dark`, also `--ink`): page background, header, hero, footer, project artwork backdrop, and
  the primary button.
- **Paper** (#fbfafe, `--paper`): the hero name, and the home page's base background.
- **White** (#ffffff, `--white`): the About and Contact bands, project cards, and primary-button text.
- **Mist** (#f6f7f7, `--mist`): the Projects band.
- **Linen** (#efeae1): retired; the Contact band is now White.
- **Slate** (#253035): project-link text.
- **Graphite** (#414b53, `--graphite`): project descriptions and the About tool lists.
- **Muted** (#55606a, `--muted`): declared for secondary text; not used yet.
- On Night, text is Paper for the name and role line, and white at set opacities: 0.78 (footer links), 0.72 (nav links,
  tile titles), 0.66 (tagline, footer role). Hairlines are Night at 0.12 (card border) and 0.1 (card footer rule).
  Text links are underlined at 5px offset, the underline at 0.3 to 0.35 opacity until hover.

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
  `h2`: "About me", "Projects", "Get in touch").
- **Title** (Lora 500, 1.5rem): project card names (`h3`).
- **Lead** (Inter 400, clamp(1.25rem, 2vw, 1.6rem)): the hero role line; Contact's sentence at 1.25rem.
- **Body** (Inter 400, 1rem, line-height 1.65): project descriptions. Section copy (About, the Projects intro) is
  1.125rem, capped at 60ch. Hero tagline is clamp(1rem, 1.3vw, 1.125rem) at line-height 1.6, capped at 44ch. All sizes
  are in rem so they follow the reader's text size. The Make Ten pages still use the older fluid `.content` size.
- **Label** (Inter 600, 0.8em, 0.04em, uppercase): project eyebrows.
- **Nav** (Lora, 1rem; the wordmark 1.125rem 500): header links and the wordmark, and the footer name.

### Named Rules
**The Serif Speaks Rule.** Lora is for names, headings and navigation. Paragraphs, buttons, tags and labels are Inter.

## Layout

A single long home page of full-width bands (hero, About, Projects, Contact, footer), each with its own background
tone, under a 64px sticky header. Every band, the header and the footer centre their content in the same 1180px column
with 6vw side padding (`.section-inner`), so everything shares one left edge. Bands are clamp(64px, 9vw, 112px) tall
above and below. The hero, About and Contact split into 5/7 or 7/5 columns from 900px.

The project grid is one column, two from 700px and three from 1100px, with 24px gaps. Cards stretch to equal height and
push their tags and links to the bottom so rows line up. The hero is as tall as its content: the name full width, then
the intro beside a 3-column grid of project artwork tiles that link to their cards. Breakpoints in use: 600px (header
wordmark), 700px, 768/769px (Make Ten pages), 900px, 1100px.

The Make Ten pages (`/make-ten`, its privacy policy and support pages) reuse the header and footer, and still use the
older `.content` column (5vw margins on phones, 20vw from 769px).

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
One solid button per screen at most, sized for a thumb, beside an underlined text link when there is a second action.
- **Shape:** gently rounded (8px).
- **Primary** (`.button`): Night fill, white Inter 600 text, 14px 24px padding. Used once, for Contact's "Email me".
- **Hover:** fills Muted Plum (white text stays above 4.5:1). Colour transitions at 0.2s ease.
- **Text links:** Inter 600, underlined at a 5px offset in a faint tone that turns solid on hover.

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

### Footer
Night band in the shared column: the Lora name with "Software engineer in Sydney" (Inter) beneath on the left, GitHub,
LinkedIn and Email as underlined text links on the right. Wraps to one column on phones.

### Hover artwork (signature)
Each project card, and each artwork tile in the hero, shows a still frame that cross-fades (0.4s) to its animation (GIF, WebP or muted looping video) on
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
- **Do** let a new section be its own full-width band with its own tone, inside `.section-inner` with a
  `.section-title` heading.

### Don't:
- **Don't** fill a surface or set text in the brand gradient (The Thin Line Rule).
- **Don't** add drop shadows or lift cards on hover (The Flat Card Rule).
- **Don't** introduce a second interactive accent beside Signal Purple.
- **Don't** set paragraphs or buttons in Lora.
