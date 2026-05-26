# ROADMAP.md — NBA 2K26 Roster Editor

Full project roadmap broken into phases, milestones, and individual steps.
Update status markers as work progresses. This is the single source of truth
for what has been built, what is next, and what is planned.

**Status key:**
`⬜ Not started` · `🔵 In progress` · `✅ Done` · `⏸ Deferred` · `❌ Cancelled`

---

## Phase 1 — Foundation & Scaffolding
**Goal:** A running Electron app shell. No real parsing. Mock data end-to-end.  
**Status:** 🔵 In progress  
**Spec:** `context/features/phase-1-foundation.md`

| # | Step | Status | Notes |
|---|---|---|---|
| 1.1 | Write CLAUDE.md | ✅ Done | |
| 1.2 | Write PROJECT-OVERVIEW.md | ✅ Done | |
| 1.3 | Write ROADMAP.md | ✅ Done | This file |
| 1.4 | Write CURRENT-FEATURE.md | ✅ Done | |
| 1.5 | Write AI-INTERACTION.md | ✅ Done | |
| 1.6 | Write CODING-STANDARDS.md | ✅ Done | |
| 1.7 | Write context/features/_TEMPLATE.md | ✅ Done | |
| 1.8 | Write context/features/phase-1-foundation.md spec | ✅ Done | |
| 1.9 | `package.json` with all dependencies | ✅ Done | |
| 1.10 | `electron-builder.yml` config | ✅ Done | |
| 1.11 | `main.js` — Electron main process | ✅ Done | |
| 1.12 | `preload.js` — contextBridge | ✅ Done | |
| 1.13 | `src/ui/index.html` — dark-theme shell + sidebar | ✅ Done | |
| 1.14 | `src/ui/styles/main.css` — dark theme variables | ✅ Done | |
| 1.15 | `src/ui/scripts/app.js` — sidebar routing | ✅ Done | |
| 1.16 | `src/ui/scripts/dashboard.js` | ✅ Done | |
| 1.17 | `src/ui/scripts/players.js` — mock table via IPC | ✅ Done | |
| 1.18 | `src/ui/scripts/teams.js` | ✅ Done | |
| 1.19 | `src/ui/scripts/badges.js` | ✅ Done | |
| 1.20 | `src/ui/scripts/shoes.js` | ✅ Done | |
| 1.21 | `src/backend/mockData.js` | ✅ Done | |
| 1.22 | `src/backend/rosterParser.js` stub | ✅ Done | |
| 1.23 | `src/backend/rosterWriter.js` stub | ✅ Done | |
| 1.24 | `src/backend/playerEditor.js` stub | ✅ Done | |
| 1.25 | `src/backend/teamEditor.js` stub | ✅ Done | |
| 1.26 | `src/backend/badgeEditor.js` stub | ✅ Done | |
| 1.27 | `src/backend/shoeEditor.js` stub | ✅ Done | |
| 1.28 | `src/backend/fileLocator.js` stub | ✅ Done | |
| 1.29 | Verify: `npm run dev` opens window, no errors | ✅ Done | scripts/dev.js launcher strips ELECTRON_RUN_AS_NODE |
| 1.30 | Verify: sidebar navigation switches panels | 🔵 In progress | Manual verify needed |
| 1.31 | Verify: Players table shows IPC mock data | 🔵 In progress | Manual verify needed |
| 1.32 | Verify: `npm run build` produces `.exe` in `dist/` | ✅ Done | `NBA 2K26 Roster Editor Setup 0.1.0.exe` produced |

---

## Phase 2 — File I/O & Buffer Round-trip
**Goal:** Real open/save dialogs. Read a file into a buffer. Write it back.  
**Status:** ⬜ Not started  
**Spec:** `context/features/phase-2-file-io.md` ← not yet written

| # | Step | Status | Notes |
|---|---|---|---|
| 2.1 | Write phase-2-file-io.md spec | ⬜ | |
| 2.2 | Open file dialog → `fs.readFile` → IPC to renderer | ⬜ | |
| 2.3 | Display loaded file path + size in status bar | ⬜ | |
| 2.4 | Save file dialog → write buffer to `.tmp` then rename | ⬜ | |
| 2.5 | Hex dump panel (read-only, offset + raw bytes + ASCII) | ⬜ | For debugging |
| 2.6 | File metadata display (size, detected version, checksum) | ⬜ | |
| 2.7 | `fileLocator.js` — auto-detect NBA 2K26 Steam path | ⬜ | |
| 2.8 | `fileLocator.js` — Windows Registry fallback | ⬜ | |
| 2.9 | `fileLocator.js` — user-override in Settings | ⬜ | |
| 2.10 | Unsaved changes indicator in status bar | ⬜ | |
| 2.11 | Warn on close if unsaved changes | ⬜ | |
| 2.12 | Verify: open `.ros` → buffer displayed in hex view | ⬜ | |
| 2.13 | Verify: save → file on disk matches original bytes | ⬜ | Round-trip |

---

## Phase 3 — Player Editor
**Goal:** Real player attribute, badge, and tendency editing from binary data.  
**Status:** ⬜ Not started  
**Spec:** `context/features/phase-3-player-editor.md` ← not yet written

| # | Step | Status | Notes |
|---|---|---|---|
| 3.1 | Write phase-3-player-editor.md spec | ⬜ | |
| 3.2 | Hex research: document player record structure | ⬜ | Community effort |
| 3.3 | `rosterParser.js` — parse player list (real offsets) | ⬜ | Needs 3.2 |
| 3.4 | `rosterWriter.js` — write player list back to buffer | ⬜ | |
| 3.5 | Player search / filter in table | ⬜ | |
| 3.6 | Click player → open edit form in right panel | ⬜ | |
| 3.7 | Edit form: all attributes (OVR, SPD, SHT, DEF, …) | ⬜ | |
| 3.8 | Edit form: all tendencies (~60 fields) | ⬜ | |
| 3.9 | Live OVR recalculation preview on attribute change | ⬜ | |
| 3.10 | `badgeEditor.js` — parse badge tiers per player | ⬜ | |
| 3.11 | Badge editor UI (Bronze / Silver / Gold / HOF selector) | ⬜ | |
| 3.12 | Bulk-edit mode (multi-select + apply delta) | ⬜ | |
| 3.13 | Undo/redo for edits (in-memory history) | ⬜ | |
| 3.14 | Verify: edit OVR → save → reopen → OVR persists | ⬜ | |
| 3.15 | Verify: edit badge → save → reopen → badge persists | ⬜ | |

---

## Phase 4 — Team Editor
**Goal:** Edit team rosters, depth charts, and coach data.  
**Status:** ⬜ Not started  
**Spec:** `context/features/phase-4-team-editor.md` ← not yet written

| # | Step | Status | Notes |
|---|---|---|---|
| 4.1 | Write phase-4-team-editor.md spec | ⬜ | |
| 4.2 | Hex research: team record structure | ⬜ | |
| 4.3 | `teamEditor.js` — parse all 30 teams | ⬜ | |
| 4.4 | Team list panel with logos (placeholder icons) | ⬜ | |
| 4.5 | Click team → show roster in main panel | ⬜ | |
| 4.6 | Drag-and-drop roster reorder (depth chart) | ⬜ | |
| 4.7 | Trade player: move from one team to another | ⬜ | |
| 4.8 | Release player (move to free agents) | ⬜ | |
| 4.9 | Sign free agent to team | ⬜ | |
| 4.10 | Salary cap display (read-only) | ⬜ | |
| 4.11 | Coach attribute fields | ⬜ | |
| 4.12 | Verify: trade player → save → reopen → player on new team | ⬜ | |

---

## Phase 5 — Appearance, Cyberface & Shoes
**Goal:** Edit cosmetic IDs — cyberface, portrait, shoes, accessories.  
**Status:** ⬜ Not started  
**Spec:** `context/features/phase-5-appearance.md` ← not yet written

| # | Step | Status | Notes |
|---|---|---|---|
| 5.1 | Write phase-5-appearance.md spec | ⬜ | |
| 5.2 | Hex research: cyberface ID offset | ⬜ | |
| 5.3 | Hex research: portrait ID offset | ⬜ | |
| 5.4 | Hex research: shoe ID offset | ⬜ | |
| 5.5 | `shoeEditor.js` — parse shoe brand + model | ⬜ | |
| 5.6 | Cyberface ID field in player edit form | ⬜ | |
| 5.7 | Portrait ID field in player edit form | ⬜ | |
| 5.8 | Shoe picker UI (brand + model dropdowns) | ⬜ | |
| 5.9 | Jersey number field | ⬜ | |
| 5.10 | Accessories fields (arm sleeve, headband, etc.) | ⬜ | |
| 5.11 | Verify: change cyberface ID → save → verify in hex | ⬜ | |

---

## Phase 6 — Contracts & Financials
**Goal:** Edit player contract length, salary, options, and Bird rights.  
**Status:** ⬜ Not started  
**Spec:** `context/features/phase-6-contracts.md` ← not yet written

| # | Step | Status | Notes |
|---|---|---|---|
| 6.1 | Write phase-6-contracts.md spec | ⬜ | |
| 6.2 | Hex research: contract fields | ⬜ | |
| 6.3 | Parse contract years, salary per year | ⬜ | |
| 6.4 | Contract edit form in player panel | ⬜ | |
| 6.5 | Option type selector (none / player / team / mutual) | ⬜ | |
| 6.6 | Bird rights flag toggle | ⬜ | |
| 6.7 | Team salary cap view (aggregate) | ⬜ | |
| 6.8 | Verify: change salary → save → reopen → salary persists | ⬜ | |

---

## Phase 7 — Polish & Distribution
**Goal:** Production-ready installer. Auto-update. Community release.  
**Status:** ⬜ Not started  
**Spec:** `context/features/phase-7-distribution.md` ← not yet written

| # | Step | Status | Notes |
|---|---|---|---|
| 7.1 | Write phase-7-distribution.md spec | ⬜ | |
| 7.2 | App icon (`.ico`) created | ⬜ | |
| 7.3 | `electron-builder` NSIS installer config | ⬜ | |
| 7.4 | Code signing setup (self-signed or certificate) | ⬜ | |
| 7.5 | Auto-updater via GitHub Releases | ⬜ | |
| 7.6 | First-run setup wizard (locate game, intro) | ⬜ | |
| 7.7 | Local crash log (`%APPDATA%/nba2k26-editor/logs/`) | ⬜ | |
| 7.8 | Settings panel: theme, game path, default save dir | ⬜ | |
| 7.9 | End-user README / help doc | ⬜ | |
| 7.10 | GitHub repository setup (issues, releases) | ⬜ | |
| 7.11 | v1.0.0 release build + community post | ⬜ | |

---

## Future / Backlog (Post v1.0)

Ideas for future versions. Not committed. Not scheduled.

| Idea | Notes |
|---|---|
| Cyberface Manager | Browse, import, assign cyberface mods |
| Jersey Manager | Edit jersey colours, numbers, alternate kits |
| Court Editor | Placeholder for court texture ID editing |
| Roster Share | Export/import roster as community `.json` format |
| Comparison Mode | Diff two roster files side-by-side |
| MyLeague Patch | Edit MyLeague save data (standings, injuries) |
| Batch Export | Export all player data to CSV/JSON |
| Plugin API | Allow community modules to extend the editor |

---

## Milestone Summary

| Milestone | Phases | Description |
|---|---|---|
| **v0.1 — Shell** | 1 | App opens, navigation works, mock data visible |
| **v0.2 — File I/O** | 1–2 | Real files open and save without corruption |
| **v0.5 — Player Edit** | 1–3 | Full player attribute + badge editing |
| **v0.7 — Teams** | 1–4 | Team rosters, depth charts, trades |
| **v0.9 — Full Feature** | 1–6 | All editing domains functional |
| **v1.0 — Release** | 1–7 | Installer, auto-update, community release |
