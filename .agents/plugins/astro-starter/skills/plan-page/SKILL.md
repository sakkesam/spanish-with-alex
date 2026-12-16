---
name: plan-page
description: Map out a single page's section-by-section visual rhythm, surface alternation, and data sources before coding.
---

# Plan Page Workflow

Make sure `docs/PROJECT_STATE.md`, `docs/DESIGN_SYSTEM.md`, and `src/styles/tokens.css` are loaded:

1. Ask me which page we are planning (e.g., Home, About, Services, Contact) and ask for any **page-specific layout references, wireframes, and real/draft copy**.
2. Propose a **Page Rhythm Map** (no code yet) presented as a short table covering:
   - **Section Order (Top to Bottom):** Component name and user goal.
   - **Surface Alternation:** `canvas`, `data-surface="subtle"`, or `data-surface="invert"` so adjacent sections separate cleanly.
   - **Layout Variety:** Confirm no two consecutive sections share the same grid structure.
   - **Data & Interactivity Tier:** Note any `src/data/` or `src/content/` file needed and Interactivity Tier (1, 2, or 3).
3. Challenge me if the page feels repetitive, overcrowded, lacks a clear CTA progression, or drifts from `DESIGN_SYSTEM.md`.
4. Once I approve, **overwrite** `docs/PROJECT_STATE.md` with the approved section queue for this page and tell me we are ready for `/build` (in a fresh chat, or now if context is tiny).
