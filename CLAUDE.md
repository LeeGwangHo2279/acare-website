# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Corporate website for KDT 한국탈취기술(주) (Korean deodorization/environmental tech company). Plain static HTML/CSS/vanilla JS — no build step, no package manager, no tests. Deployed by GitHub Pages straight from `main`. All user-facing copy is Korean; code comments are also written in Korean.

## Workflow (owner's preference)

- Commit and push **directly to `main`** — no feature branches or PRs. Pushing to `main` is the deploy; GitHub Pages updates ~1–2 min later.
- The owner works from both VS Code (local) and Claude Code on the web; keep `main` as the single source of truth.
- Typical loop: make the change → show a screenshot (desktop, plus mobile when layout is affected) → push after the owner OKs it → owner verifies on the live GitHub Pages site and gives follow-up feedback.
- Feedback may reference visible on-page text, a screenshot, or a specific tag/class — locate the element by grepping for that text/class.

## Previewing

Pages open directly from disk (`file:///…/index.html`); a local server is optional (`python3 -m http.server`). Use Playwright/Chromium for screenshots — check both a desktop viewport (~1440px) and a mobile viewport, since every layout has separate mobile behavior.

## Architecture

There are two independent families of pages:

**1. The production site** — `index.html`, `product-*.html`, `certificate.html`
- All share `style.css` + `script.js`.
- Header (mega-menu GNB + mobile nav) and footer are **copy-pasted into every page**; a nav/footer change must be applied to each of these files.
- `script.js` is one `DOMContentLoaded` handler with feature blocks that no-op when their elements are absent: header scroll state, PC mega-menu, mobile menu toggle, hero background slider, scroll-reveal (IntersectionObserver), biochemical product tabs (`.biochem-tab[data-target]` → panel id, only on `product-biochemical.html`), certificate lightbox (only on `certificate.html`).
- `style.css` is organized in commented sections per page/component; design tokens are CSS variables in `:root` (navy `--color-primary`, teal `--color-accent`, `--header-height`, `--max-width`).
- Nav links to pages that do **not exist yet**: `about-overview.html`, `about-history.html`, `about-location.html`, `notice.html`, `contact.html`.

**2. Homepage design variants** — `index-2.html` … `index-13.html`
- Alternative homepage designs (title suffix names the style, e.g. "Layout A · Sidebar", "Ref · 세창 스타일"). Each is self-contained with its own stylesheet/script and its own class prefix; they do not use `style.css`/`script.js`, and changes to one never affect another or the production site.
- Asset naming is not uniform — check the page's `<link>`/`<script>` tags:
  - `index-2`…`index-5` → `style-a`…`style-d` / `script-a`…`script-d`
  - `index-7`…`index-9` → `style-e`…`style-g` / `script-e`…`script-g`
  - `index-6`, `index-11`, `index-12`, `index-13` → `style-N` / `script-N`
- `index-12` is a fixed header/main/footer shell where the main area switches "covers" (touch swipe on mobile).

## Assets

- `images/` — subfolders by content (`certificates/`, `orp-chemical/`, `freeco/`, `pet-detail/`, `process/`, `references/`, `brochure/`, …); top-level hero/product thumbnails/logo.
- `files/` — downloadable PDF catalog.
- Filenames include Korean characters in places; keep paths exact when linking.
