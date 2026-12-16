# Astro Static Site Core Rules

## Session Start (Mandatory)
At the start of a new conversation, silently read once:
1. `docs/PROJECT_STATE.md`
2. `docs/DESIGN_SYSTEM.md` and `src/styles/tokens.css` — required **before any design, layout, or UI/styling work** (skip for pure config/tooling tasks).

## Scope & Pacing
- **Small batches only:** Build **1 to 2 sections maximum** per iteration. Never scaffold an entire page of code in a single response.
- **Component isolation:** Every page section lives in its own `.astro` component (`src/components/sections/<page>/<SectionName>.astro`), imported cleanly into the page file.
- **Reuse before creating:** Check the `Available UI Primitives` list in `PROJECT_STATE.md` (and `src/components/ui/`) before writing buttons, badges, containers, or section headers. Never duplicate shared UI primitives inside a section.
- **Browser gate:** After building, STOP and wait for user browser review across desktop, tablet, and mobile before moving on.
- **Verify changes:** Run `npm run check && npm run build` before wrapping up significant code changes.

## Styling, Surfaces & Motion
- Use **Astro scoped `<style>` blocks** paired with **CSS Custom Properties** from `src/styles/tokens.css`.
- **Zero magic numbers:** Reference `tokens.css` for all colors, typography, spacing, measure, radii, z-index, and motion durations. Ask before adding a new token.
- **Surface theming:** Apply `data-surface="subtle"` or `data-surface="invert"` on `<section>` wrappers rather than adding `variant="dark"` overrides to child components. Semantic tokens automatically invert inside `[data-surface]` containers.
- **Motion discipline:** Use only `--duration-fast`, `--duration-base`, and `--ease-out` from `tokens.css`, respecting `prefers-reduced-motion`.
- Write flat, readable CSS (max 2 selector levels deep) so a human can open any `.astro` file and adjust values by hand in seconds.

## Data, Assets & Interactivity
- **Local images:** Store all local content images in `src/assets/` and render with Astro's `<Image />` component with explicit `alt` text. Keep `public/` strictly for untouched static files (`favicon.svg`, `robots.txt`, OG images).
- **Content separation:** Store repeating structured data (FAQs, testimonials, services, navigation, case studies) in `src/data/*.ts` or Astro Content Collections (`src/content/`), not hardcoded inside large HTML blocks.
- **3-Tier Interactivity Ladder:**
  1. **Native HTML/CSS first** (`<details>`, `<dialog>`, CSS transitions/hover).
  2. **Vanilla Astro `<script>`** for lightweight DOM behavior (mobile menu toggle, sticky scroll states, form feedback).
  3. **Astro Islands (`src/components/islands/`)** for stateful widgets (calculators, live filters, multi-step forms). Keep framework choice flexible per project; default to `client:visible` or `client:idle` (`client:load` strictly for above-the-fold instant interaction), and style using `tokens.css`.
- **Astro Docs MCP:** Use the `astro-docs` MCP server whenever verifying current Astro APIs (Content Collections, Astro Assets/Image, View Transitions, Islands/hydration) instead of guessing.

## Anti-Slop Design Guardrails
Unless explicitly requested in `DESIGN_SYSTEM.md`, do NOT use:
- Generic purple/blue gradients, glassmorphism blur cards, or glowing neon accents.
- Default "3-column icon cards with rounded corners and drop shadows" when editorial typography, hairline borders, or asymmetric grids fit better.
- Generic placeholder marketing copy ("Elevate your brand", "Unlock the power of...", "Seamless solutions").