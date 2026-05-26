# NBA 2K26 Roster Editor — Project Overview

> Electron desktop application for offline PC modding of NBA 2K26 roster files.

---

## Vision

Give the modding community a **clean, reliable, open-source tool** to edit every
meaningful field in an NBA 2K26 roster file — player attributes, badges,
tendencies, appearances, contracts, and team rosters — without needing to hex-edit
raw binary or reverse-engineer offsets by hand every season.

---

## Target Users

- NBA 2K PC modders who want to edit rosters without third-party paid tools.
- Community roster creators who release updated rosters seasonally.
- Single-player offline gamers who want to tune their MyLeague experience.

---

## Platform

| Item | Detail |
|---|---|
| OS | Windows 10 / 11 (x64) |
| Electron | v28+ |
| Node.js | v18+ |
| Distribution | Standalone `.exe` installer via `electron-builder` |

---

## Auto-Detected Game Path

```
E:\Program Files (x86)\Steam\steamapps\common\NBA 2K26
```

`fileLocator.js` also checks the default Steam library path and the Windows
Registry for non-standard installs.

---

## Phase Roadmap

### Phase 1 — Foundation (current)
Goal: Project scaffolding, UI shell, IPC plumbing, mock data flow end-to-end.

- [x] CLAUDE.md written
- [x] PROJECT-OVERVIEW.md written
- [x] context/features/ folder created
- [ ] `package.json` with all dependencies
- [ ] `main.js` Electron entry point
- [ ] `preload.js` with contextBridge
- [ ] `src/ui/index.html` dark-theme shell with sidebar
- [ ] `src/ui/styles/main.css`
- [ ] `src/ui/scripts/app.js` routing logic
- [ ] Backend stubs: rosterParser, rosterWriter, teamEditor, playerEditor,
      badgeEditor, shoeEditor, fileLocator
- [ ] Mock data flowing through IPC to player table

### Phase 2 — File I/O
Goal: Real file open/save dialog, buffer round-trip, hex dump view for debugging.

- [ ] Open file dialog → read raw buffer
- [ ] Save file dialog → write buffer to disk
- [ ] Hex dump panel (read-only) for offset debugging
- [ ] File metadata display (size, checksum, detected version)

### Phase 3 — Player Editor
Goal: Real player attribute editing backed by actual binary offsets.

- [ ] Reverse-engineer / document player record structure
- [ ] Parse all attributes (OVR, SPD, SHT, DEF, …)
- [ ] Parse all tendencies (~60 fields)
- [ ] Parse all badges (Bronze/Silver/Gold/HOF)
- [ ] Editable form with live OVR recalculation preview
- [ ] Bulk-edit mode (select multiple players, apply attribute delta)

### Phase 4 — Team Editor
Goal: Edit team rosters, depth charts, coach attributes.

- [ ] Team list panel
- [ ] Drag-and-drop roster reorder
- [ ] Trade / release / sign player within editor
- [ ] Salary cap display

### Phase 5 — Appearance & Assets
Goal: Cyberface IDs, portrait IDs, shoe assignments, accessories.

- [ ] Cyberface ID field per player
- [ ] Portrait ID field per player
- [ ] Shoe brand + model assignment
- [ ] Jersey number editing

### Phase 6 — Contracts & Financials
Goal: Edit player contracts, cap hits, years remaining.

- [ ] Contract length, salary, year fields
- [ ] Bird rights flag
- [ ] Option types (player, team, mutual)

### Phase 7 — Polish & Distribution
Goal: Packaged installer, auto-update, community release.

- [ ] `electron-builder` NSIS installer
- [ ] Auto-updater via GitHub Releases
- [ ] Crash reporting (Sentry or local log)
- [ ] First-run setup wizard
- [ ] README for end users

---

## Module Responsibilities

| Module | Responsibility |
|---|---|
| `rosterParser.js` | Read raw `Buffer` → structured JS object |
| `rosterWriter.js` | Structured JS object → raw `Buffer` |
| `playerEditor.js` | CRUD operations on player records in memory |
| `teamEditor.js` | CRUD operations on team records in memory |
| `badgeEditor.js` | Read/write badge tier fields within player records |
| `shoeEditor.js` | Read/write shoe/accessory fields within player records |
| `fileLocator.js` | Detect NBA 2K26 install path from Steam, registry, user prefs |

---

## Key Constraints & Risks

| Risk | Mitigation |
|---|---|
| Binary format is undocumented | Placeholder parsers + community hex research |
| File format changes each patch | Version detection header + parser version map |
| Corrupt writes could brick save files | Always write to temp file first, then rename |
| Electron security | `nodeIntegration: false`, contextBridge only |

---

## Contributing / Next Steps

1. Read `CLAUDE.md` before writing any code.
2. Pick a feature from the Phase roadmap above.
3. Write a spec in `context/features/` using the feature template.
4. Implement backend → IPC → UI in that order.
5. Open a PR with the feature branch named `feature/phase-N-description`.
