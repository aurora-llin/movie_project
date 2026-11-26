---
name: "Reel & Grain"
description: "An editorial, minimalist dark-slate design system with subtle film-grain textures and warm coral accents for film curation and critique."
---

## Overview

Reel & Grain is an editorial film curation and review platform built for cinephiles, critics, and thoughtful viewers. The interface evokes the quiet focus of an arthouse screening room and the tactile precision of a printed film journal. Deep slate surfaces recede behind crisp poster photography and literary typography, while warm coral accents mark active curation, ratings, and primary actions.

The design style pairs **Minimalism** with **Tactile Editorial** restraint: generous breathing room, crisp hairline dividers, subtle film-grain atmosphere, and a disciplined typographic hierarchy that treats film titles, director credits, and curator notes with equal care.

## Colors

The palette is anchored in deep **Dark Slate** neutrals (`#0E141D` to `#2F3540`) to prevent light-text halation and let richly colored film posters command attention. **Warm Coral** (`#F26457` / `#FFB4AA`) serves as the signature accent for primary calls to action, active filter states, and star ratings, while a muted **Teal** (`#5CDBC1`) is reserved for watched-status indicators.

- **Primary & Coral Accent:** Used for the primary "Create New List" action, active filter pills, and interactive hover highlights.
- **Dark Slate Surfaces:** Stepped tonal containers (`surface-container-lowest` through `surface-container-highest`) separate sticky navigation, collection cards, and poster frames without heavy drop shadows.
- **Outline & Muted Text:** Low-contrast slate-tinted neutrals keep metadata, timestamps, and counts legible yet secondary to titles and imagery.

```yaml
colors:
  coral-accent: "#F26457"
  light:
    primary: "#AD322A"
    on-primary: "#FFFFFF"
    primary-container: "#F26457"
    on-primary-container: "#5E0003"
    secondary: "#8E4B44"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEA89E"
    on-secondary-container: "#793B34"
    tertiary: "#006B5B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#00A58D"
    on-tertiary-container: "#003229"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9FF"
    on-background: "#161C26"
    surface: "#F9F9FF"
    surface-dim: "#D5DAE8"
    surface-bright: "#F9F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F3FF"
    surface-container: "#E8EEFC"
    surface-container-high: "#E3E8F6"
    surface-container-highest: "#DDE2F0"
    on-surface: "#161C26"
    surface-variant: "#FDDBD6"
    on-surface-variant: "#58413E"
    outline: "#8C716D"
    outline-variant: "#E0BFBB"
    inverse-surface: "#2B313B"
    inverse-on-surface: "#EBF1FF"
    inverse-primary: "#FFB4AA"
  dark:
    primary: "#FFB4AA"
    on-primary: "#690004"
    primary-container: "#F26457"
    on-primary-container: "#5E0003"
    secondary: "#FFB4AA"
    on-secondary: "#551F1A"
    secondary-container: "#743730"
    on-secondary-container: "#F7A298"
    tertiary: "#5CDBC1"
    on-tertiary: "#00382E"
    tertiary-container: "#00A58D"
    on-tertiary-container: "#003229"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0E141D"
    on-background: "#DDE2F0"
    surface: "#0E141D"
    surface-dim: "#0E141D"
    surface-bright: "#333944"
    surface-container-lowest: "#080E18"
    surface-container-low: "#161C26"
    surface-container: "#1A202A"
    surface-container-high: "#242A34"
    surface-container-highest: "#2F3540"
    on-surface: "#DDE2F0"
    surface-variant: "#58413E"
    on-surface-variant: "#E0BFBB"
    outline: "#A78A86"
    outline-variant: "#58413E"
    inverse-surface: "#DDE2F0"
    inverse-on-surface: "#2B313B"
    inverse-primary: "#AD322A"
```

## Typography

A three-voice editorial hierarchy pairs **Crimson Pro** for expressive display and section titles, **Commissioner** for clean UI controls and curator copy, and **Spline Sans Mono** for tabular release years, ratings, and engagement counts.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

The desktop layout uses a centered **Fixed-Max-Width Grid** (`max-w-[1280px]`) with `32px` outer page padding and a strict `4px`/`8px` spacing scale. Curated Collections sit in a 3-column grid above a 5-column responsive film poster grid (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5`) with `20px`–`24px` gutters so posters breathe without crowding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy drop shadows. The dark slate canvas (`#0E141D`) steps up to `surface-container-low` (`#161C26`) and `surface-container` (`#1A202A`) for cards and sticky bars, paired with subtle `1px` borders in `outline-variant` at low opacity. Subtle CSS film-grain texture overlays the background canvas at very low opacity (`3–4%`) to add analog warmth without reducing text legibility. Poster hover overlays use a dark vertical gradient scrim so white/light ratings and action icons remain crisp over bright poster art.

## Shapes

Poster frames and collection cards use restrained, architectural corners (`6px`–`12px`) that honor the rectangular proportions of 2:3 film posters. Filter pills and primary action buttons use full pill radii (`9999px`) to contrast softly against the crisp poster geometry.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and tactile, like sliding a 35mm print onto a lightbox. Poster hover overlays fade in smoothly over `150ms`, while poster artwork scales gently (`scale-[1.03]`) with `ease-out` deceleration. Honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  overlay-reveal:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  poster-zoom:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Literate, observant, and understated—like an independent cinema program guide. Avoids hype, exclamation marks, and algorithmic jargon.
- **Capitalisation:** Title case for film titles and collection titles; sentence case for filter labels, curator notes, and UI actions.
- **Terminology:** Use "Lists" or "Collections" (not "Playlists"), "Watched" (not "Viewed"), and "Curator" (not "Influencer").
- **Button and action labels:** Concise verb phrases (`Create New List`, `Add to list`, `Mark watched`).
- **Numbers & ratings:** Ratings use one decimal place or half-star increments (`4.5`, `4.8`) with `tabular-nums`; release years are 4-digit monospace (`1994`, `2023`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
