---
name: review
description: Run a code, token, accessibility, and responsive visual audit on a completed page before shipping.
---

# Page Review Workflow

Do NOT edit any files until the user approves your findings. Support running the full review (both passes) or just one pass if requested (`code` or `visual`).

## Step 1: Gather Scope
Ask which page or folder to audit (default: the most recently completed page in `src/pages/` and its imported components in `src/components/`).

## Pass 1 — Code, Token & Accessibility Audit (Principal Frontend Engineer)
Inspect every file in scope against these criteria:
1. **Token, Surface & Design Compliance:** Flag hardcoded colors, font families, border-radii, motion durations, or magic spacing values that should reference `tokens.css`. Flag manual dark-mode overrides that should rely on `[data-surface="invert"]` or `[data-surface="subtle"]`. Flag violations of the **Banned Clichés** list in `DESIGN_SYSTEM.md`.
2. **Component Architecture & Reuse:** Flag `.astro` files over ~220–250 lines only if they mix distinct concerns or contain extractable markup. Verify typed `interface Props` with sensible defaults and `src/components/ui/` reuse.
3. **Data, Assets & Form Hygiene:** Verify local images live in `src/assets/` and use Astro `<Image />` with explicit `alt` text (`loading="eager"` / `fetchpriority="high"` on above-the-fold hero imagery only). Flag large hardcoded arrays that belong in `src/data/` or `src/content/`. For forms, verify labels, validation, loading/success/error feedback, and spam protection.
4. **CSS Craft & Maintainability:** Flag unused CSS classes, selectors deeper than 2 levels, `!important` overrides, or fixed pixel heights that risk overflow.
5. **Astro, Islands & Performance Hygiene:** Verify the 3-Tier Interactivity Ladder; for islands in `src/components/islands/`, verify the lightest hydration directive (`client:visible` or `client:idle`) and token-only styling.
6. **Semantic HTML & Accessibility:** Check heading hierarchy (`h1` -> `h2` -> `h3`), landmarks (`header`, `nav`, `main`, `footer`), `<button>` vs. `<a>`, `:focus-visible` states, and `prefers-reduced-motion`.

## Pass 2 — Visual & Responsive Audit (Senior Creative Director)
Inspect the rendered page at **Desktop (`1440px`)**, **Tablet (`900px`)**, and **Mobile (`390px`)** — either by inspecting the running local dev server via browser tools (when available) or asking the user for full-page screenshots:
1. **Cross-Section Cohesion:** Flag drift in padding rhythm, font weight, border thickness, radius, or button styling between adjacent sections.
2. **Vertical Pacing & Density:** Flag cramped sections, awkward voids, or adjacent sections that fail to separate cleanly via `[data-surface]`.
3. **Typography & Readability:** Check headline-to-body contrast, widows/orphans, lines exceeding ~65–70ch, and mobile headline scale.
4. **Tablet Breakpoint Integrity (`900px`):** Hunt for squished grids, orphan cards, or crowded header links.
5. **Visual Hierarchy & CTA Prominence:** Confirm primary actions scan clearly within 3 seconds without clutter.
6. **Design System & Anti-Slop Check:** Verify alignment with `docs/DESIGN_SYSTEM.md`.

## Step 3: Present Findings
Group findings into:
- **Blockers (Fix Now):** Hardcoded tokens, broken semantics, accessibility gaps, broken forms, layout overflow/contrast issues.
- **Refactors & Visual Fixes (Recommended):** Duplicated `ui/` primitives, misplaced data/assets, spacing/grid drift across viewports.
- **Polish (Optional):** Minor naming, CSS, or visual cleanup.

For each item, cite **file path (or section + viewport), issue, and proposed fix** in 1–2 lines.

## Step 4: Fix on Approval
Ask which items to fix (e.g., "Fix Blockers + Refactors"). Apply only approved fixes cleanly, run `npm run check && npm run build` to verify zero errors, and remind the user to run `/handoff` and commit.
