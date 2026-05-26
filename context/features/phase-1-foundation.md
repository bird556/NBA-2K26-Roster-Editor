# Feature: Phase 1 — Foundation & Project Scaffolding

**Phase:** Phase 1  
**Status:** In Progress  
**Owner:** —  
**Created:** 2026-05-26  
**Last Updated:** 2026-05-26  

---

## Summary

Stand up the complete Electron project skeleton so every subsequent feature has a
working shell to build into. This phase produces zero real NBA 2K26 functionality —
its only job is a running app with dark-theme UI, sidebar navigation, a mock player
table, and a clean IPC pipeline that future features can extend.

---

## User Story

> As a **developer**, I want a **working Electron app shell** so that I can
> implement real roster-editing features one at a time into a stable foundation.

---

## Acceptance Criteria

- [ ] `npm run dev` opens an Electron window without errors.
- [ ] Sidebar shows: Dashboard, Teams, Players, Badges, Shoes & Gear, Settings.
- [ ] Clicking a sidebar item swaps the main panel content.
- [ ] Players panel shows a placeholder table populated with mock data from the
      backend via IPC — not hardcoded in the HTML.
- [ ] `npm run build` produces a `.exe` in `dist/` (Windows only).
- [ ] No `nodeIntegration: true` — everything through `contextBridge`.
- [ ] All backend modules exist as stubs with JSDoc and `TODO` markers.
- [ ] `fileLocator.js` returns a hardcoded mock path (real detection is Phase 2).

---

## UI / UX

Dark theme. Two-column layout: fixed sidebar (240 px) + fluid main panel.

```
┌────────────────────────────────────────────────────┐
│  ░ NBA 2K26 Roster Editor          [— □ ✕]         │
├──────────────┬─────────────────────────────────────┤
│              │                                      │
│  Dashboard   │   PLAYERS                            │
│  Teams       │   ┌──────────────────────────────┐   │
│  Players ◄── │   │ # │ Name  │ Team │ OVR │ POS │   │
│  Badges      │   ├──────────────────────────────┤   │
│  Shoes       │   │ 1 │ —     │ —    │  —  │  —  │   │
│  Settings    │   │ 2 │ —     │ —    │  —  │  —  │   │
│              │   └──────────────────────────────┘   │
│              │                                      │
└──────────────┴─────────────────────────────────────┘
```

- Active sidebar item highlighted with accent colour (NBA red `#C8102E`).
- Monospace font for attribute numbers.
- Status bar at bottom: file path + unsaved-changes indicator.

---

## Backend / IPC

### IPC Channels (Phase 1)

| Channel | Direction | Payload | Response |
|---|---|---|---|
| `roster:getMockPlayers` | renderer → main | — | `Player[]` |
| `settings:get` | renderer → main | — | `{ settings }` |

### Modules to Create (all stubs)

- `src/backend/rosterParser.js`
- `src/backend/rosterWriter.js`
- `src/backend/playerEditor.js`
- `src/backend/teamEditor.js`
- `src/backend/badgeEditor.js`
- `src/backend/shoeEditor.js`
- `src/backend/fileLocator.js`
- `src/backend/mockData.js` — shared mock data used by all stubs

### Mock Player Shape

```js
{
  id: 1,
  firstName: 'LeBron',
  lastName: 'James',
  position: 'SF',
  teamId: 14,
  teamAbbr: 'LAL',
  overall: 96,
  height: '6\'9"',
  weight: 250,
  jersey: 23,
  attributes: {
    speed: 85, acceleration: 84, strength: 88, vertical: 80,
    stamina: 90, hustle: 92, overallDurability: 95,
    ballHandling: 93, passingAccuracy: 91, passIQ: 94,
    offensiveConsistency: 93,
    midRangeShooting: 85, threePointShooting: 82,
    freeThrowShooting: 73, shotIQ: 96,
    layup: 97, standingDunk: 85, drivingDunk: 95,
    postHook: 85, postFade: 82, postControl: 88,
    drawFoul: 90, hands: 90,
    interiorDefense: 78, perimeterDefense: 80,
    steal: 67, block: 64, offensiveRebound: 68, defensiveRebound: 82,
    helpDefenseIQ: 87, passPerception: 88, defensiveConsistency: 80,
  },
  badges: [],      // TODO Phase 3
  tendencies: {}, // TODO Phase 3
  cyberface: 0,   // TODO Phase 5
  portrait: 0,    // TODO Phase 5
  shoeId: 0,      // TODO Phase 5
}
```

---

## Files to Create

```
nba2k26-roster-editor/
├── CLAUDE.md
├── PROJECT-OVERVIEW.md
├── context/
│   └── features/
│       ├── _TEMPLATE.md
│       └── phase-1-foundation.md       ← this file
├── package.json
├── electron-builder.yml
├── main.js
├── preload.js
└── src/
    ├── backend/
    │   ├── mockData.js
    │   ├── rosterParser.js
    │   ├── rosterWriter.js
    │   ├── playerEditor.js
    │   ├── teamEditor.js
    │   ├── badgeEditor.js
    │   ├── shoeEditor.js
    │   └── fileLocator.js
    └── ui/
        ├── index.html
        ├── styles/
        │   └── main.css
        └── scripts/
            ├── app.js
            ├── dashboard.js
            ├── players.js
            ├── teams.js
            ├── badges.js
            └── shoes.js
```

---

## Binary Format Notes

N/A — Phase 1 uses only mock data. No binary parsing.

---

## Dependencies

- Depends on: nothing (this is the root feature)
- Blocks: all other phases

---

## Testing Plan

- [ ] Manual: run `npm run dev`, confirm window opens.
- [ ] Manual: click every sidebar item, confirm panel switches.
- [ ] Manual: confirm Players table shows mock data (not hardcoded HTML).
- [ ] Manual: open DevTools, confirm no console errors.
- [ ] Manual (Windows): run `npm run build`, confirm `.exe` in `dist/`.

---

## Open Questions

- Q1: Should the initial window size be maximised or a fixed 1280×800?
  → Recommendation: 1280×800 min-size, resizable, remember last size in settings.
- Q2: Do we need an app icon for Phase 1 or can it ship with the Electron default?
  → Use default for Phase 1; add icon in Phase 7.

---

## Out of Scope

- Real binary file parsing (Phase 2+).
- Real file open/save dialogs (Phase 2).
- Auto-detection of NBA 2K26 install path (Phase 2).
- Any actual editing of fields (Phase 3+).
