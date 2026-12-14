# Project Context

## Overview
- **Project name:** my-website
- **Type:** Static personal website (multi-page portfolio with a demo sign-in flow)
- **Owner:** Khalwawi Moemen
- **Repository:** https://github.com/moemen7627/my-website.git
- **Default branch:** `main`
- **Workspace:** `C:\Users\azert\OneDrive\Desktop\my-website`

## Current Structure
```text
.
+-- .git/
+-- CONTEXT.md
+-- index.html           # Main public landing page
+-- login.html           # Sign-in page (demo auth)
+-- register.html        # Account creation page (demo auth)
+-- forgot-password.html # Password reset page (demo auth)
+-- projects.html        # Projects page (requires demo sign-in)
+-- auth.js              # Client-side demo auth logic (localStorage/sessionStorage)
+-- styles.css           # Site styles
+-- moemen.html          # Legacy page (redirects to index.html)
```

## Key Files
- `index.html` — Main public landing page (English).
  - Sections: Home, About, Skills, Projects gate, Contact, Footer
  - Projects CTA adapts when a user is signed in (via `auth.js`)
- `login.html` — Sign-in page.
  - Email/username + password form
  - "Remember me", forgot-password link, and create-account link
  - Redirects to requested page (`next` param, defaults to projects)
- `register.html` — Create-account page (demo).
  - Validates name/email/username/password
  - Saves account locally in browser storage
- `forgot-password.html` — Demo password reset page.
  - Updates password for an existing local demo account
- `projects.html` — Projects page.
  - Redirects to sign-in if no active session
  - Shows signed-in user label and logout button
- `auth.js` — Demo auth helper.
  - Stores users in `localStorage` and session in `sessionStorage` (or `localStorage` when "remember me" is used)
  - Hashes passwords with Web Crypto SHA-256 when available (fallback for older browsers)
  - Seeds a default demo account on first use
- `styles.css` — Purple/white responsive theme and shared UI styles.
- `moemen.html` — Legacy redirect to `index.html`.

## Tech Stack
- Plain HTML, CSS, and vanilla JavaScript (no build tools or package manager)
- Static hosting friendly (GitHub Pages)

## Development Notes
- Preview locally by opening `index.html` in a browser.
- This is **not real secure authentication** (no backend). It is a front-end demo flow using browser storage.
- Default demo account (seeded by `auth.js`): `moemen@example.com` / username `moemen` / password `Moemen1234`.
- The contact button uses a placeholder email (`moemen.khalwawi@example.com`) in `index.html`.

## Recent Commits
- `7740caa` Add demo login page to access projects
- `e2b19ef` Switch site theme to purple palette
- `a594fe4` Rewrite site content in English and polish copy