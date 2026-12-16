# Design System — Spanish with Alex

## Aesthetic Direction
**Murcia Sun & Editorial Clarity** — warm Mediterranean plaster and terracotta balanced with crisp UK tutoring authority. Designed to give busy GCSE/A-Level parents immediate trust and clarity while letting Alex's bubbly, talking-first personality shine for adult travel and conversation learners.

## Typography & Font Loading
- **Display:** `Kiwi Maru` (`400`, `500`) — all headings locked to `font-weight: 500` in `global.css` (never faux-bolded).
- **Body & UI:** `Zen Maru Gothic` (`400`, `500`, `700`).
- **Self-Hosted Loading:** `@fontsource/kiwi-maru` and `@fontsource/zen-maru-gothic` imported in `src/layouts/BaseLayout.astro` using **Latin / Latin-Ext subsets only** (never Japanese bundles).
- **Numerals:** Use `font-variant-numeric: tabular-nums` on years of experience, lesson durations, pricing, and editorial numbers.

## Color & Surface System
- **Light Surfaces:** Canvas `#FAF7F2` · Elevated Surface `#FFFFFF` · Subtle Band `#F2ECE2` (`data-surface="subtle"`)
- **Inks (Light):** Primary Espresso `#1C1917` · Muted `#5C554E` · Borders `#E3DBD0` (strong `#1C1917`)
- **Primary Accent:** Terracotta Vermilion `#C8432B` (hover `#A73420`, ink `#FFFFFF`, tint `#FBECE8`, focus ring `#C8432B`)
- **Inverted Surface (`data-surface="invert"`):** Deep Olive-Charcoal `#1F2421` (surface `#29302C`), warm cream ink `#FAF7F2` (muted `#C2BDB4`), Sunlit Coral accent `#F28466` (hover `#F79D84`, dark ink `#1C1917`)
- All primary/muted text and accent pairs meet WCAG AA+ contrast.

## Surfaces, Geometry & Signature Motif
- **Flat Editorial Hierarchy:** Prefer whitespace, `1px` hairlines (`--border-hairline`), and alternating `[data-surface]` bands over drop shadows.
- **Radii:** Consistent `--radius-sm` (`4px`) and `--radius-md` (`6px`); `--radius-pill` (`999px`) strictly for small tags/pills and primary pill buttons if used.
- **Signature Motifs:** Subtle Spanish hand-fan (*abanico*) line mark (nodding to Alex's logo) and oversized editorial numerals (`01`, `02`, `03`).

## Motion Feel
Crisp, warm, and unhurried using `--duration-fast` (`150ms`), `--duration-base` (`260ms`), and `--ease-out`, respecting `prefers-reduced-motion`.

## Banned Clichés
1. Primary Spanish-flag red/yellow color blocks, flamenco clipart, or country-flag badges everywhere.
2. Generic tutoring-marketplace "card soup" (3 identical drop-shadow icon boxes + stock photos of headset tutors).
3. Stiff British private-school navy-and-gold crests that hide Alex's warmth.
