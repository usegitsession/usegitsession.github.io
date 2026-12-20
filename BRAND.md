# Git Session brand

## Name
- Product name in sentences: **Git Session**
- Wordmark: lowercase `gitsession` in a monospace face, with `git` in Muted and
  `session` in Paper, followed by a Signal-coloured terminal cursor block.

## Mark
An S-shaped branch line (S for *session*) running from an amber ring, where the
session starts, to a solid mint dot, the current commit.

| File | Use |
| --- | --- |
| `public/brand/logo-mark.svg` | Mark on its ink tile: app icons, avatars |
| `public/brand/logo-mark-bare.svg` | Mark alone, on dark backgrounds |
| `public/brand/logo-lockup.svg` | Mark + wordmark, horizontal |
| `public/brand/og-image-1200x630.png` | Social share card |
| `public/favicon.svg`, `*.png` | Favicons and home-screen icons |

Use the mark on dark backgrounds only (Ink or Ink 2). Don't recolour it, rotate it
or add effects. Keep clear space of at least a quarter of its width around it.

## Colour
| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#0B1020` | Background |
| Ink 2 | `#151B2E` | Raised surfaces |
| Line | `#1E2640` | Hairlines, dot grid |
| Paper | `#F2EFE8` | Primary text |
| Muted | `#8A93A8` | Secondary text, `git` in the wordmark |
| Signal | `#3DDC97` | Primary accent: branch line, cursor, links on hover |
| Commit | `#FFB547` | Secondary accent: session-start ring, status dot |

Signal and Commit are accents: use them sparingly, never for large areas of text.

## Type
- Headings, wordmark, UI labels: system monospace
  (`ui-monospace, SF Mono, JetBrains Mono, Cascadia Code, Menlo, Consolas`)
- Body text: system sans-serif

The tokens live as CSS variables (`--gs-*`) at the top of `src/styles.css`.
