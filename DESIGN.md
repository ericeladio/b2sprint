# Design system — B2 Sprint

## Visual direction

British Council editorial public-site feel: white header with a four-dot indigo/cyan mark, full-bleed
indigo hero bands with cyan halo graphics and halftone texture, and content-forward cards on
white/lilac paper. Display type is expressive and tightly tracked; body copy stays calm and legible.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--indigo-950` | `#12032e` | Deepest background, shadows |
| `--indigo-900` | `#1a0642` | Hero bands |
| `--indigo-800` | `#23085a` | Primary brand indigo, buttons |
| `--indigo-600` | `#54309e` | Links, focus accents |
| `--cyan-500` | `#00dcff` | Signature accent, buttons on indigo |
| `--cyan-600` | `#00a6c7` | Cyan text/icons on white |
| `--coral-500` | `#ff6b57` | Warm secondary accent |
| `--yellow-500` | `#ffd166` | Writing skill accent |
| `--paper` | `#ffffff` | Page surface |
| `--paper-tint` | `#f7f4fd` | Section tint |
| `--ink` | `#1b0b3a` | Body text |
| `--muted` | `#62577a` | Secondary text |
| `--border` | `#e6e0f2` | Card borders |

Typography: `Bricolage Grotesque` (display, 500–800) and `Source Sans 3` (body, 400–700), self-hosted
from `public/fonts`. Radii: 8/12/20px. Motion: short hover/press transitions and progress width
transitions only; all disabled under `prefers-reduced-motion`.

## Components

- Header: white, sticky, 76px, four-dot mark, text nav with cyan underline on active.
- Hero: full-bleed indigo, large display headline, current-week panel in white, cyan pill CTA.
- Page hero: full-bleed indigo band, display title, inline facts (no kicker labels).
- Stats: single bordered white strip with four columns and hairline dividers.
- Cards: 12px radius, 1px border, minimal shadow.
- Day cards: standard hairline card; skill icon tile uses the skill's solid accent with white icon.
- Progress bars: lilac track with indigo-to-cyan fill.
