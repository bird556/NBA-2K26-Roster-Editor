# AI-INTERACTION.md — Guidelines for Working with Claude

This file defines how to get the best results from AI-assisted development on
this project. Read it at the start of every new Claude session. Paste the
relevant sections into context when starting a focused task.

---

## How to Start a Session

Paste this block at the top of every new Claude conversation:

```
I am working on the NBA 2K26 Roster Editor project.
Please read the following files for context before doing anything:
- CLAUDE.md
- context/CURRENT-FEATURE.md
- context/ROADMAP.md

The current task is: [describe what you want to do today]
```

Then paste the contents of those three files into the message. Claude has no
memory between sessions — this context block is your handshake.

---

## Prompting Patterns That Work Well

### Starting a new feature
```
Implement the spec at context/features/phase-1-foundation.md.
Generate all files listed in the "Files to Create" section.
Follow the ground rules in CLAUDE.md.
Output each file separately with its full path as a header.
```

### Fixing a bug
```
Bug: [describe what is wrong and what you expected]
File: [filename]
Relevant code: [paste the function or block]
Do not change anything outside this function unless you explain why.
```

### Adding to an existing module
```
Add a function to src/backend/playerEditor.js that [does X].
The function signature should match the JSDoc style already in the file.
Do not modify existing functions — append only.
```

### Asking for a code review
```
Review src/backend/rosterParser.js for:
- Correctness of Buffer reads
- Missing bounds checks
- Anything that would break on an empty or malformed file
Reply with specific line-level feedback, not general advice.
```

### Asking for a spec
```
Write a feature spec for [feature name] using the template at
context/features/_TEMPLATE.md.
The feature is: [one paragraph description].
Save it as context/features/[filename].md.
```

---

## What to Include in Every Prompt

| Always include | Why |
|---|---|
| The file you want changed | Prevents edits to wrong files |
| The function name (if relevant) | Keeps changes surgical |
| What "done" looks like | Gives Claude a clear stopping point |
| Any constraints | Avoids solutions that break other things |

---

## What to Avoid

| Don't do this | Do this instead |
|---|---|
| "Fix my app" | "Fix the IPC handler in main.js for the `roster:getMockPlayers` channel — it returns undefined instead of the mock array" |
| "Make it look better" | "Update main.css: increase sidebar item padding to 14px, change active highlight to `#C8102E`" |
| "Add player editing" | "Implement the spec at context/features/phase-3-player-editor.md" |
| Paste the whole codebase | Paste only the relevant file(s) |
| Ask Claude to guess binary offsets | Always mark offset questions as TODO |

---

## Context Window Management

Claude's context window is finite. For long sessions:

1. Start fresh conversations for each feature — don't let one chat grow to
   hundreds of messages.
2. Paste only files relevant to the current task.
3. For backend work: paste `CLAUDE.md` + the relevant backend module.
4. For UI work: paste `CLAUDE.md` + `index.html` + the relevant UI script.
5. Never paste the full project in one go — it wastes context on unrelated code.

---

## Reviewing Claude's Output

Before accepting any generated code, check:

- [ ] No `nodeIntegration: true` anywhere.
- [ ] No `require()` calls inside `src/ui/scripts/` files.
- [ ] No hardcoded binary offsets without a `// TODO` comment.
- [ ] All new IPC channels are added to the table in `CLAUDE.md`.
- [ ] All new functions have JSDoc comments.
- [ ] `async/await` used — no raw callbacks or `.then()` chains.
- [ ] No new `npm` packages installed without being listed in `package.json`.

---

## When Claude Gets Something Wrong

1. Paste the incorrect output back with a specific correction:
   ```
   This is wrong: [paste the bad section]
   The issue is: [explain what's wrong]
   Fix only this section, leave everything else unchanged.
   ```
2. If Claude keeps repeating the same mistake, add a rule to the
   "DO NOT" section of `CLAUDE.md` and reference it in your next prompt.

---

## Binary Format Work (Special Rules)

When doing hex research or reverse engineering:

```
I have found the following offsets in the NBA 2K26 roster file.
Please update rosterParser.js to implement real parsing for these fields.
Do not touch any field that is still marked TODO.

Confirmed offsets:
- Player overall rating: 0x[XXXX], 1 byte, uint8
- Player first name: 0x[XXXX], 24 bytes, UTF-8 null-terminated
[etc.]
```

Never ask Claude to guess offsets. Always provide confirmed data from your
own hex research or community sources.

---

## Session Closing Checklist

Before ending a session:

- [ ] Update `context/CURRENT-FEATURE.md` — tick completed items.
- [ ] Add a dated note to the Running Notes section in `CURRENT-FEATURE.md`.
- [ ] If new IPC channels were added, update the table in `CLAUDE.md`.
- [ ] If a feature completed, move it to the Completed section and promote
      the next item from the queue.
- [ ] Commit everything with a message like `feat(phase-1): add main.js and preload.js`.
