---
name: handoff
description: Overwrite PROJECT_STATE.md cleanly (under 40 lines) so this chat can be closed and the next chat starts fresh.
---

# Session Handoff Workflow

1. **Overwrite** `docs/PROJECT_STATE.md` (never append historical logs). Keep the entire file strictly under **40 lines** using this exact format. Collapse completed *pages* into one summary line each; list section-by-section checkboxes ONLY for the active page:

# Project State
- **Project:** [1-line summary + active island framework if any, else "Framework-free"]
- **Active Page:** [Page name & route]

## Completed Pages & Shell
- [x] Shell & UI Primitives — `BaseLayout`, `Header`, `Footer`, `404`
- [x] [Finished Page Name] ([N] sections) — `src/pages/...`

## Active Page Progress
- [x] [Done Section] — `src/components/sections/...`
1. [ ] **[Next Section]** — [Layout, `data-surface`, data source]
2. [ ] **[Following Section]** — [Layout, `data-surface`, data source]

## Available UI Primitives (`src/components/ui/`)
- [Comma-separated list, e.g., `Button`, `SectionHeader`, `Container`, `Badge`]

## Locked Decisions & Quirks
- [Max 5 concise bullets of non-obvious decisions made so far]

2. If any token in `src/styles/tokens.css` was added or adjusted during this chat, ensure it has a clear inline comment.
3. Reply ONLY with: **"State updated. Safe to commit and close this chat."**
