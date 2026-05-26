# CURRENT-FEATURE.md — Active Work Tracker

This file tracks what is being worked on **right now**, what has shipped, and
running notes from each session. Update it every time you start or finish a
feature. Keep it honest — it's the single source of truth for project momentum.

---

## 🔨 Currently In Progress

**Feature:** Phase 1 — Foundation & Project Scaffolding  
**Spec:** `context/features/phase-1-foundation.md`  
**Started:** 2026-05-26  
**Target:** TBD  

### Active Checklist

- [ ] `package.json` with all dependencies
- [ ] `electron-builder.yml`
- [ ] `main.js` — Electron main process
- [ ] `preload.js` — contextBridge exposure
- [ ] `src/ui/index.html` — dark-theme shell with sidebar
- [ ] `src/ui/styles/main.css`
- [ ] `src/ui/scripts/app.js` — sidebar routing
- [ ] `src/ui/scripts/dashboard.js`
- [ ] `src/ui/scripts/players.js` — mock player table via IPC
- [ ] `src/ui/scripts/teams.js`
- [ ] `src/ui/scripts/badges.js`
- [ ] `src/ui/scripts/shoes.js`
- [ ] `src/backend/mockData.js`
- [ ] `src/backend/rosterParser.js` — stub
- [ ] `src/backend/rosterWriter.js` — stub
- [ ] `src/backend/playerEditor.js` — stub
- [ ] `src/backend/teamEditor.js` — stub
- [ ] `src/backend/badgeEditor.js` — stub
- [ ] `src/backend/shoeEditor.js` — stub
- [ ] `src/backend/fileLocator.js` — stub
- [ ] Verified: `npm run dev` opens window with no errors
- [ ] Verified: sidebar navigation switches panels
- [ ] Verified: Players table shows mock data from IPC (not hardcoded HTML)
- [ ] Verified: no console errors in DevTools
- [ ] Verified: `npm run build` produces `.exe` in `dist/`

### Session Notes

> Add timestamped notes here as you work. What decisions were made? What
> problems came up? What was deferred?

- **2026-05-26** — Project docs created: CLAUDE.md, PROJECT-OVERVIEW.md,
  context/features/_TEMPLATE.md, context/features/phase-1-foundation.md,
  context/CURRENT-FEATURE.md. Ready to begin code generation for Phase 1.

---

## ✅ Completed Features

_Nothing shipped yet. History will accumulate here as phases close._

<!--
TEMPLATE — copy this block when a feature ships:

### Phase N — Feature Name
**Spec:** `context/features/filename.md`  
**Completed:** YYYY-MM-DD  
**Summary:** One sentence on what shipped.  
**Notes:**
- Any gotchas, deviations from spec, or follow-up TODOs discovered during build.
-->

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
