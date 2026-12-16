# Astro Client Starter

Lean, token-driven Astro starter for building fast, maintainable client websites with Antigravity.

## 1. New Client Setup

1. Create a new repo from this template and install dependencies:
   ```sh
   npm install
   ```
2. Update `name` in `package.json`.
3. Set your production domain (`site`) in `astro.config.mjs`.
4. Replace `public/favicon.svg` and `public/favicon.ico`, add `public/apple-touch-icon.png` and an OG image (pass `ogImage` to `BaseLayout`), and review `public/robots.txt`.

## 2. Client Build Workflow

The repo ships a workspace plugin at `.agents/plugins/astro-starter/` with project rules, the `astro-docs` MCP server, and 5 slash-command skills:

1. **`/design-grill`** — Lock aesthetic direction, `@fontsource` fonts, palette, and motion into `docs/DESIGN_SYSTEM.md` and `src/styles/tokens.css`.
2. **`/build`** *(Shell)* — Build `Header`, `Footer`, `404`, `src/data/navigation.ts`, and core `src/components/ui/` primitives, then verify in the browser.
3. **`/plan-page`** — Map a page's section rhythm, `[data-surface]` alternation, layout variety, and data sources into `docs/PROJECT_STATE.md`.
4. **`/build`** *(Sections)* — Build 1–2 sections at a time into `src/components/sections/`, reusing `src/components/ui/` primitives, and verify in the browser.
5. **`/review`** — Audit completed pages for tokens, accessibility, Astro hygiene, and responsive visual polish (`1440px`, `900px`, `390px`).
6. **`/handoff`** — Condense `docs/PROJECT_STATE.md` (<40 lines) before committing or opening a fresh chat.

> **Tip:** For a small 1-page site you can run steps 1–5 in one or two chats. On larger multi-page builds, run `/handoff` and start a fresh chat per page (or every few sections).

## 3. Architecture & Conventions

- **Design Tokens & Surfaces:** Edit `src/styles/tokens.css`. Apply `data-surface="subtle"` or `data-surface="invert"` on `<section>` wrappers in `src/styles/global.css` so child components adapt automatically without dark-mode prop overrides.
- **3-Tier Interactivity:**
  1. Native HTML/CSS (`<details>`, `<dialog>`, CSS transitions)
  2. Vanilla Astro `<script>` for light DOM behavior
  3. Islands in `src/components/islands/` (`client:visible` or `client:idle` by default)
- **Project Structure:**
  - `src/assets/` — Local images rendered with Astro `<Image />`
  - `src/content/` & `src/data/` — Content Collections and structured TS data
  - `src/components/ui/` — Reusable primitives (`Button`, `SectionHeader`, etc.)
  - `src/components/layout/` — `Header`, `Footer`
  - `src/components/sections/` — Isolated page sections
  - `src/layouts/BaseLayout.astro` — SEO meta, skip link, global CSS imports
  - `public/` — Untouched static files (`robots.txt`, favicons, OG images)

## 4. Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start dev server (`localhost:4321`) |
| `npm run check` | Run Astro & TypeScript checks |
| `npm run build` | Build production output to `dist/` |
| `npm run preview` | Preview production build locally |
