# CLAUDE.md — AI Assistant Context for NBA 2K26 Roster Editor

This file tells Claude (or any AI assistant) everything it needs to know to work
effectively on this project. Read this before touching any code.

---

## What This Project Is

An **Electron-based Windows desktop application** for modding NBA 2K26 roster/save
files offline. Users load binary `.ros` or save files, edit player attributes,
badges, tendencies, shoes, and team data through a UI, then write the changes back
to disk in the original binary format.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Desktop shell | Electron (main process) |
| Frontend | HTML + CSS + Vanilla JS (no framework) |
| Backend logic | Node.js modules (CommonJS) |
| Binary parsing | Node.js `Buffer` API |
| IPC | Electron `ipcMain` / `ipcRenderer` via `contextBridge` |
| Packaging | `electron-builder` → `.exe` |

---

## Folder Layout (canonical)

```
nba2k26-roster-editor/
├── CLAUDE.md                  ← you are here
├── PROJECT-OVERVIEW.md
├── context/
│   └── features/              ← one markdown spec per feature
├── package.json
├── electron-builder.yml
├── main.js                    ← Electron main process
├── preload.js                 ← contextBridge exposure
├── src/
│   ├── backend/
│   │   ├── rosterParser.js
│   │   ├── rosterWriter.js
│   │   ├── teamEditor.js
│   │   ├── playerEditor.js
│   │   ├── badgeEditor.js
│   │   ├── shoeEditor.js
│   │   └── fileLocator.js
│   └── ui/
│       ├── index.html
│       ├── styles/
│       │   └── main.css
│       └── scripts/
│           ├── app.js
│           ├── dashboard.js
│           ├── players.js
│           ├── teams.js
│           ├── badges.js
│           └── shoes.js
```

---

## Ground Rules for AI Assistance

### DO

- Keep all backend logic in `src/backend/` as pure Node.js modules (no DOM, no
  Electron APIs).
- Keep all UI logic in `src/ui/scripts/`. Never `require()` Node modules directly
  from UI scripts — use IPC.
- Add a `// TODO:` comment anywhere real NBA 2K26 binary offsets are needed.
- Comment every function with JSDoc.
- Use `async/await` everywhere — no raw callbacks.
- Validate inputs before writing to buffer (bounds check, type check).
- Keep IPC channel names in a shared constants file when there are more than five.

### DO NOT

- Do **not** guess binary offsets or data structures for the NBA 2K26 file format.
  Mark them `TODO` and leave a clear placeholder.
- Do **not** use `nodeIntegration: true`. All Node access goes through `preload.js`
  + `contextBridge`.
- Do **not** write monolithic files. Each editor domain gets its own module.
- Do **not** use ESM (`import/export`) — Electron main process uses CommonJS.
- Do **not** install packages without updating `package.json`.

---

## IPC Contract (current)

All channels follow the pattern `domain:action`.

| Channel | Direction | Payload | Response |
|---|---|---|---|
| `file:open` | renderer → main | — | `{ path, buffer }` |
| `file:save` | renderer → main | `{ path, buffer }` | `{ success, error? }` |
| `roster:parse` | renderer → main | `{ buffer }` | `{ players, teams, ... }` |
| `roster:write` | renderer → main | `{ rosterData }` | `{ buffer }` |
| `settings:get` | renderer → main | — | `{ settings }` |
| `settings:set` | renderer → main | `{ key, value }` | `{ success }` |

Add new channels to this table when you add them to `main.js`.

---

## Feature Development Workflow

1. Write a feature spec in `context/features/FEATURE_NAME.md` (use the template).
2. Get the spec reviewed/approved before writing code.
3. **Create a feature branch** before touching any code:
   ```bash
   git checkout -b feature/phase-N-description
   ```
4. Implement backend module first, then IPC handler, then UI.
5. Test with a dummy buffer before connecting real file I/O.
6. **Before every commit:** run `npm run dev` and confirm no console errors.
7. **Before merging to `main`:** run `npm run build` and confirm `.exe` is produced
   without errors. All acceptance criteria in the phase spec must be ticked off.
8. Merge to `main` only via a PR (or `git merge --no-ff`) — never commit directly
   to `main`.

---

## Session Start Checklist (read every session)

At the start of every new Claude session:

- [ ] Read `CLAUDE.md` (this file).
- [ ] Read `context/CURRENT-FEATURE.md` — note what's in progress and what's done.
- [ ] Read `context/ROADMAP.md` — check phase/step statuses.
- [ ] Confirm you are on the correct feature branch (`git branch`).
- [ ] After completing any step, mark it in `context/ROADMAP.md`
      (`⬜` → `🔵` when starting, `🔵` → `✅` when done) **and** tick the
      checkbox in `context/CURRENT-FEATURE.md` in the same commit.

---

## Branch & Merge Rules

| Situation | Action |
|---|---|
| Starting any new phase or major step | `git checkout -b feature/phase-N-description` |
| Completing a phase | All tests pass → PR/merge → `✅` in ROADMAP.md |
| Hotfix on a shipped phase | `git checkout -b fix/short-description` |
| Never | Commit directly to `main` |

Branch naming: `feature/phase-N-description` · `fix/short-description` · `chore/description`

---

## Binary Parsing Philosophy

NBA 2K26 roster files are proprietary binary. Until offsets are reverse-engineered:

- All parser functions return **mock data** shaped exactly like real data would be.
- The mock shape is the contract. UI is built against the mock.
- When real offsets are discovered, only the parser internals change — the return
  shape stays the same.

Mock data lives in `src/backend/mockData.js`.

---

## Build & Run

```bash
# Install dependencies
npm install

# Run in dev mode (opens Electron window)
npm run dev

# Package to .exe (Windows, run on Windows or with Wine)
npm run build
```

Output `.exe` will be in `dist/`.

---

## Current Status

See `PROJECT-OVERVIEW.md` for the phase roadmap and what's done vs. pending.
