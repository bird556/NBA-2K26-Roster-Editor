# CODING-STANDARDS.md — Code Conventions for NBA 2K26 Roster Editor

All code in this project — human-written or AI-generated — must follow these
standards. If a generated file violates a rule here, reject it and ask for a fix.

---

## Language & Module System

- **CommonJS only.** `require()` / `module.exports`. No `import`/`export`.
  Electron's main process does not support ESM without extra config; we keep
  things simple.
- **Node.js 18+.** Use modern APIs (`fs/promises`, `path`, `os`). No polyfills.
- **Strict mode.** Every `.js` file starts with `'use strict';`.

---

## File & Folder Naming

| Type | Convention | Example |
|---|---|---|
| JS modules | camelCase | `rosterParser.js` |
| CSS files | kebab-case | `main.css` |
| HTML files | kebab-case | `index.html` |
| Feature specs | kebab-case | `phase-1-foundation.md` |
| Constants | UPPER_SNAKE_CASE | `MAX_PLAYERS` |
| IPC channels | `domain:action` | `roster:getMockPlayers` |

No spaces in filenames. Ever.

---

## JavaScript Style

### Formatting

- 2-space indentation. No tabs.
- Single quotes for strings: `'hello'` not `"hello"` (except JSON).
- Semicolons required.
- Max line length: 100 characters.
- Trailing comma on multi-line arrays and objects.

```js
// ✅ correct
const player = {
  id: 1,
  name: 'LeBron James',
  overall: 96,
};

// ❌ wrong
const player = {id: 1, name: "LeBron James", overall: 96}
```

### Functions

- Always `async/await`. No raw callbacks. No `.then()/.catch()` chains.
- Named functions over anonymous arrows for top-level exports.
- Arrow functions are fine for inline callbacks and array methods.

```js
// ✅ correct — named, async, exported
async function parseRoster(buffer) {
  // ...
}
module.exports = { parseRoster };

// ❌ wrong — anonymous, callback-style
module.exports.parseRoster = function(buffer, cb) { cb(null, result); };
```

### Error Handling

- Every `async` function that does I/O must have a `try/catch`.
- Errors must include context: `throw new Error(`parseRoster: ${err.message}`)`.
- Never swallow errors silently. At minimum, `console.error()` and rethrow.

```js
async function readRosterFile(filePath) {
  try {
    const buffer = await fs.readFile(filePath);
    return buffer;
  } catch (err) {
    throw new Error(`readRosterFile: failed to read "${filePath}" — ${err.message}`);
  }
}
```

### JSDoc

Every exported function gets a JSDoc block. No exceptions.

```js
/**
 * Parses a raw roster file buffer into a structured roster object.
 *
 * @param {Buffer} buffer - Raw bytes from the .ros file.
 * @returns {Promise<RosterData>} Parsed roster with players, teams, etc.
 * @throws {Error} If the buffer is too short or the magic header is missing.
 */
async function parseRoster(buffer) {
```

### TODO Comments

Use this exact format so they're easy to grep:

```js
// TODO(phase-2): replace mock with real buffer read at offset 0x0000
// TODO(hex-research): confirm player name offset before implementing
```

Always include the phase or reason in parentheses.

---

## Electron-Specific Rules

### Security (non-negotiable)

```js
// main.js — BrowserWindow config
const win = new BrowserWindow({
  webPreferences: {
    nodeIntegration: false,      // ← MUST be false
    contextIsolation: true,      // ← MUST be true
    preload: path.join(__dirname, 'preload.js'),
  },
});
```

Never change these. If a feature seems to need `nodeIntegration: true`, the
solution is a new IPC channel — not relaxing security.

### IPC

- Channel names: `domain:action` pattern. e.g. `player:getAll`, `file:open`.
- Every `ipcMain.handle()` in `main.js` gets a comment describing its payload
  and return shape.
- `ipcRenderer` is never accessed directly from UI scripts. Only via the
  `window.api` object exposed by `contextBridge` in `preload.js`.

```js
// preload.js — correct pattern
contextBridge.exposeInMainWorld('api', {
  getMockPlayers: () => ipcRenderer.invoke('roster:getMockPlayers'),
});

// src/ui/scripts/players.js — correct usage
const players = await window.api.getMockPlayers();

// ❌ never do this in UI scripts
const { ipcRenderer } = require('electron');
```

### File I/O

- Never write directly to the original roster file. Always write to a `.tmp`
  file first, then `fs.rename()` to replace. Prevents corruption on crash.
- Always validate buffer size before writing: check it is non-zero and within
  a sane range before touching disk.

---

## CSS Standards

- CSS custom properties (variables) for all colours and spacing.
- Dark theme variables defined on `:root`.
- No inline styles in HTML. No `style=""` attributes.
- Class names: kebab-case. e.g. `.sidebar-item`, `.player-table`.
- No `!important` unless absolutely unavoidable (and comment why).

```css
/* ✅ correct */
:root {
  --color-bg-primary: #0d0d0f;
  --color-accent: #C8102E;
  --color-text-primary: #e8e8e8;
  --spacing-md: 16px;
}

.sidebar-item {
  padding: var(--spacing-md);
  color: var(--color-text-primary);
}
```

---

## Binary Parsing Standards

- All buffer reads must check bounds before reading:
  ```js
  if (offset + length > buffer.length) {
    throw new Error(`parsePlayer: read out of bounds at offset 0x${offset.toString(16)}`);
  }
  ```
- Use explicit endianness: `buffer.readUInt32LE()` not `readUInt32()`.
- Document every offset in a comment on the same line:
  ```js
  const overall = buffer.readUInt8(0x0042); // Player overall rating (0–99)
  ```
- Group related reads with a section comment:
  ```js
  // --- Attributes (0x0040 – 0x007F) ---
  const speed       = buffer.readUInt8(0x0040);
  const acceleration = buffer.readUInt8(0x0041);
  ```

---

## Git Conventions

### Branch Names

```
feature/phase-1-foundation
feature/phase-2-file-io
fix/player-table-ipc-null
chore/update-electron-version
```

### Commit Messages

Follow Conventional Commits:

```
feat(phase-1): add Electron main process boilerplate
feat(phase-1): add dark-theme sidebar UI shell
fix(ipc): return empty array instead of undefined from getMockPlayers
chore: update electron-builder to 24.x
docs: update CURRENT-FEATURE checklist for phase-1
```

Format: `type(scope): short description`

Types: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`

### Commit Hygiene

- One logical change per commit.
- Never commit `node_modules/`, `dist/`, or `*.tmp` files.
- Always update `context/CURRENT-FEATURE.md` in the same commit that
  completes a checklist item.

---

## What AI-Generated Code Must Pass Before Merging

Run through this checklist on every AI output before accepting it:

- [ ] `'use strict';` at top of every `.js` file
- [ ] No `nodeIntegration: true`
- [ ] No `require()` inside `src/ui/scripts/`
- [ ] All exports have JSDoc
- [ ] All `async` functions have `try/catch`
- [ ] All buffer reads have bounds checks (or a `// TODO` marking them missing)
- [ ] All new IPC channels documented in `CLAUDE.md`
- [ ] No hardcoded binary offsets without a `// TODO` comment
- [ ] CSS uses variables, no inline styles
- [ ] `npm run dev` still opens without errors after the change
