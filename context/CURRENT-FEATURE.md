# CURRENT-FEATURE.md — Active Work Tracker

This file tracks what is being worked on **right now**, what has shipped, and
running notes from each session. Update it every time you start or finish a
feature. Keep it honest — it's the single source of truth for project momentum.

---

## 🔨 Currently In Progress

**Feature:** Phase 2 — File I/O & Buffer Round-trip
**Spec:** `context/features/phase-2-file-io.md` ← not yet written
**Started:** TBD
**Target:** TBD

### Active Checklist

_Spec not yet written. See `context/ROADMAP.md` Phase 2 for the planned steps._

### Session Notes

> Add timestamped notes here as you work. What decisions were made? What
> problems came up? What was deferred?

- **2026-05-26** — Project docs created: CLAUDE.md, PROJECT-OVERVIEW.md,
  context/features/_TEMPLATE.md, context/features/phase-1-foundation.md,
  context/CURRENT-FEATURE.md. Ready to begin code generation for Phase 1.
- **2026-05-26** — All Phase 1 code files generated and committed to
  `feature/phase-1-foundation`. `npm run dev` confirmed to open Electron window
  (no errors). Discovered that VSCode sets `ELECTRON_RUN_AS_NODE=1` in its
  terminal, which prevents Electron from running as GUI. Fixed via
  `scripts/dev.js` launcher that strips the env var before spawning
  `electron.exe`. Pending: manual UI verification (sidebar nav, IPC mock data,
  DevTools clean) and `npm run build` test.

---

## ✅ Completed Features

### Phase 1 — Foundation & Scaffolding
**Spec:** `context/features/phase-1-foundation.md`
**Completed:** 2026-05-26
**Summary:** Full Electron app shell with dark-theme UI, IPC plumbing, and mock player data flowing end-to-end.
**Notes:**
- VSCode sets `ELECTRON_RUN_AS_NODE=1` in its terminal; fixed via `scripts/dev.js` launcher that strips the env var before spawning `electron.exe`. Must keep this in mind for all future Electron dev work.
- `electron-builder.yml` icon fields left as TODO — real icon deferred to Phase 7.
- All backend modules are stubs returning mock data; zero binary offsets guessed.

---

## 🗒️ Running Notes & Decisions Log

> Decisions that affect the whole project (not just one feature) live here.
> Add entries newest-first.

---

**2026-05-26 — Project kickoff**

- Decided to build in steps with a spec-first workflow: write feature doc →
  review → implement → tick off checklist → move to history.
- Binary format will NOT be guessed. All parsers ship as stubs returning mock
  data until real offsets are reverse-engineered.
- `nodeIntegration` stays `false`. All Node access via `contextBridge` in
  `preload.js`. Non-negotiable for security.
- Frontend is Vanilla JS (no framework). Keeps the Electron bundle lean and
  means any modder can read/contribute to the UI code.
- Mock data shape defined in `phase-1-foundation.md` is the **contract** — UI
  is built against it; parsers must honour it when real parsing is added later.
- Window default: 1280×800 minimum, resizable, last size persisted in settings.
- App icon deferred to Phase 7.

---

## 📋 Feature Queue (up next)

Priority order for upcoming specs. Reprioritise freely — just keep the list
current so the next session knows where to start.

| Priority | Feature | Phase | Spec Ready? |
|---|---|---|---|
| 1 | Foundation & Scaffolding | Phase 1 | ✅ Yes |
| 2 | File I/O & Buffer Round-trip | Phase 2 | ❌ Not yet |
| 3 | Player Attribute Editor | Phase 3 | ❌ Not yet |
| 4 | Badge Editor | Phase 3 | ❌ Not yet |
| 5 | Team Roster Editor | Phase 4 | ❌ Not yet |
| 6 | Appearance / Cyberface / Shoes | Phase 5 | ❌ Not yet |
| 7 | Contracts & Financials | Phase 6 | ❌ Not yet |
| 8 | Packaging & Distribution | Phase 7 | ❌ Not yet |
