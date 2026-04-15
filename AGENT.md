# AGENT.md — Portfolio Website (Adedamola Charles)

Clean, minimal, bold **3-page** personal portfolio designed for high-contrast clarity and newsletter conversion.

## What this project is

- **Owner name**: Adedamola Charles
- **Primary goal**: Clearly communicate identity + work
- **Conversion goal**: Capture newsletter subscribers (UI-only form; you’ll connect backend later)
- **Pages (exactly 3)**:
  - `index.html` (Home)
  - `about.html` (About)
  - `projects.html` (Projects)

## Design direction (strict)

- **Style**: clean, minimal, bold, modern
- **Layout**: lots of whitespace, strong section separation, minimal text per section
- **Typography**: strong, large headings; readable body text
- **Motion**: no unnecessary animations (only subtle hover/active transitions)

## Color palette

- **Background**: white
- **Text/structure**: black (and near-black)
- **Single accent (violent red)**: `#ff1a1a`
  - **Use ONLY for**: buttons, links, important highlights
  - **Avoid**: red backgrounds/accents elsewhere, extra colors

## Typography

Loaded from Fontshare:

```html
<link href="https://api.fontshare.com/v2/css?f[]=nunito@400&f[]=bebas-neue@400&display=swap" rel="stylesheet">
```

- **Headings**: `"Bebas Neue", sans-serif`
- **Body**: `"Nunito", sans-serif`
- **Headings are intentionally BIG** for premium, high-impact hierarchy.

## File map

- `index.html`
  - Hero (name + placeholder identity line + CTAs)
  - Short introduction (placeholder)
  - Featured projects (2–3 cards, placeholder content)
  - Newsletter signup section (email + submit; no backend)
- `about.html`
  - Page header (bold H1 + short placeholder summary)
  - Sections: **My story**, **What I do**, **What I’m building toward**
- `projects.html`
  - Page header
  - Clean grid of multiple placeholder projects (each: title + one-line description + optional link)
- `styles.css`
  - Design system: spacing, typography scale, buttons/links (red), cards/grid, newsletter form
  - Responsive layout (single-column → multi-column at wider widths)
- `script.js`
  - Sets footer year (`#year`)
  - Highlights active nav link based on current file

## Newsletter form (UI only)

- Location: Home page `index.html` section `#newsletter`
- Fields:
  - Email input (`type="email"`, `required`)
  - Submit button
- No backend logic is implemented; connect your provider later.

## How to preview locally

This is a static site (no build tooling required).

- **Quickest**: open `index.html` in a browser.
- **Recommended**: use a simple static server (so relative links behave consistently), e.g. VSCode “Live Server” extension.

## Deploy

Deploy as a static site to Vercel/Netlify/GitHub Pages.

- Ensure these files are published at the site root:
  - `index.html`, `about.html`, `projects.html`, `styles.css`, `script.js`
- Links use **relative paths** (e.g. `./about.html`) for portability.

## Editing content (placeholders)

Everything is intentionally placeholder text and placeholder project data.

- Replace identity line in `index.html` hero “lead” paragraph.
- Replace intro paragraph in Home “Short introduction”.
- Replace project titles/descriptions in:
  - Home featured cards (`index.html`)
  - Projects grid (`projects.html`)
- Replace About page sections (`about.html`) with your real story and direction.

## Guardrails (do not break)

- Do not add more pages (must remain exactly **3**).
- Do not add more colors; keep **one** red accent used sparingly.
- Keep layout minimal and intentional (avoid clutter / heavy effects).
