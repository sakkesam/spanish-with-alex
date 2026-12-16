---
name: build
description: Build the site shell and core UI primitives (first run) or the next 1–2 page sections, then stop for browser review.
---

# Build Workflow

Make sure `docs/PROJECT_STATE.md`, `docs/DESIGN_SYSTEM.md`, and `src/styles/tokens.css` are loaded.

Check `docs/PROJECT_STATE.md` to pick the right mode (or follow the user's explicit request):

## Mode A: Shell & UI Primitives (when Shell is unchecked in `PROJECT_STATE.md`)
1. **Propose the Shell & UI Plan (Max 8 lines):** List the exact files to create/update:
   - `src/data/navigation.ts` (header links, primary CTA, footer columns, legal links).
   - `src/layouts/BaseLayout.astro` (wire `<Header />` and `<Footer />`, verify fonts/SEO/OpenGraph).
   - `src/components/layout/Header.astro` (desktop nav + accessible mobile drawer/toggle with Tier 2 `<script>`).
   - `src/components/layout/Footer.astro`
   - `src/pages/404.astro` using `BaseLayout`.
   - Only the core reusable primitives needed in `src/components/ui/` (e.g., `Button.astro`, `SectionHeader.astro`, `Container.astro`, `Badge.astro`).
   Wait for a quick "go" or edits.
2. **Build Cleanly:**
   - Ensure every `ui/` primitive has a typed TypeScript `interface Props` with sensible defaults.
   - Verify all primitives inherit semantic CSS custom properties so they work automatically inside default, `[data-surface="subtle"]`, and `[data-surface="invert"]` sections without dark-mode variant hacks.
3. **Browser Gate:** Run `npm run check && npm run build`, summarize what was built, and stop so the user can test desktop (`1440px`), tablet (`900px`), mobile (`390px`), and keyboard navigation (`Tab` / `Escape` on mobile nav).
4. Once approved, remind the user to run `/handoff` (listing every new `ui/` primitive under **Available UI Primitives**), commit, and run `/plan-page`.

## Mode B: Page Sections (default once Shell is complete)
1. Identify the next **1–2 sections** in the current page queue (or the specific component requested).
2. **Micro-Plan First (5 lines max):** Briefly state:
   - Component file path(s) (`src/components/sections/...`) and any `src/data/` or `src/assets/` files used.
   - Which existing `src/components/ui/` primitives will be reused.
   - Layout structure, responsive behavior (desktop, tablet, mobile), and `data-surface` value.
   Wait for a quick "go" or adjustment.
3. **Build:** Create the isolated `.astro` component(s) with typed `interface Props`, clean semantic HTML, and scoped `<style>` blocks using `tokens.css`, then wire them into the page file.
4. **Browser Gate:** Run `npm run check && npm run build`, summarize what was built in 2–3 bullets, and stop so the user can inspect desktop (`1440px`), tablet (`900px`), and mobile (`390px`) in the browser and request tweaks.
5. Refine until approved, then remind the user to run `/handoff`, commit, and start a fresh chat if context is getting long.
