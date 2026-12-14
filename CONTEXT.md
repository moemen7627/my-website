# Project Context

## Overview
- **Project name:** my-website
- **Type:** Static personal website (single-page portfolio/landing page)
- **Owner:** Khalwawi Moemen
- **Repository:** https://github.com/moemen7627/my-website.git
- **Default branch:** `main`
- **Workspace:** `C:\Users\azert\OneDrive\Desktop\my-website`

## Current Structure
```text
.
├── .git/
├── CONTEXT.md
├── index.html      # Main site page (new version)
├── styles.css      # Site styles
└── moemen.html     # Legacy page (redirects to index.html)
```

## Key Files
- `index.html` — Main website page.
  - Sections: hero/accueil, à propos, compétences, projets, contact, footer
  - Responsive navigation with mobile menu toggle
  - French-language content
  - Uses Google Fonts (Inter) and a separate stylesheet
- `styles.css` — Visual design and responsive layout.
  - Teal/white modern theme with cards, gradients, and soft shadows
  - Responsive breakpoints for tablet/mobile
  - Accessible focus styles and reduced-motion support
- `moemen.html` — Legacy entry point kept for compatibility; redirects to `index.html`.

## Tech Stack
- Plain HTML, CSS, and a small inline JavaScript snippet (no build tools or package manager)
- No backend, tests, or CI configuration in the repository

## Development Notes
- To preview locally, open `index.html` in a web browser.
- The contact button uses a placeholder email (`moemen.khalwawi@example.com`) in `index.html`; replace it with the real address.
- `moemen.html` is retained only as a redirect for old links.

## Recent Commits
- `ef5e9e1` Adding Colors And Something Else
- `b81d918` New File
