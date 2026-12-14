# Project Context

## Overview
- **Project name:** my-website
- **Type:** Static personal website (multi-page, portfolio/landing + login-gated projects)
- **Owner:** Khalwawi Moemen
- **Repository:** https://github.com/moemen7627/my-website.git
- **Default branch:** `main`
- **Workspace:** `C:\Users\azert\OneDrive\Desktop\my-website`

## Current Structure
```text
.
├── .git/
├── CONTEXT.md
├── index.html      # Main public landing page
├── login.html      # Login page for projects access (demo/front-end only)
├── projects.html   # Protected projects page (requires demo login)
├── styles.css      # Site styles
└── moemen.html     # Legacy page (redirects to index.html)
```

## Key Files
- `index.html` — Main website page (English).
  - Sections: Home, About, Skills, Projects (login gate), Contact, Footer
  - "Projects" nav/button links to `login.html` (projects are not fully public on the home page)
  - Responsive navigation with mobile menu toggle
- `login.html` — Demo login page.
  - Simple front-end login form (no backend/auth server)
  - Demo credentials: `moemen` / `1234`
  - Stores a session flag in `sessionStorage` and redirects to `projects.html`
- `projects.html` — Projects page.
  - Redirects to `login.html` if the user is not logged in (sessionStorage check)
  - Displays project cards and includes a logout button
- `styles.css` — Visual design and responsive layout.
  - Purple/white modern theme with cards, gradients, and soft shadows
  - Responsive breakpoints for desktop/tablet/mobile
  - Includes styles for login and projects pages
  - Accessible focus styles and reduced-motion support
- `moemen.html` — Legacy entry point kept for compatibility; redirects to `index.html`.

## Tech Stack
- Plain HTML, CSS, and a small inline JavaScript (no build tools or package manager)
- No backend, tests, or CI configuration in the repository

## Development Notes
- To preview locally, open `index.html` in a web browser.
- The projects "login" is a front-end demo only (uses `sessionStorage` and hardcoded demo credentials). It is **not** real security.
- Demo login: username `moemen`, password `1234`.
- The contact button uses a placeholder email (`moemen.khalwawi@example.com`) in `index.html`; replace it with the real address.

## Recent Commits
- `e2b19ef` Switch site theme to purple palette
- `a594fe4` Rewrite site content in English and polish copy
- `5552ca1` Improve responsive layout across screen sizes
- `cc9d8a3` Redesign website with modern responsive landing page
