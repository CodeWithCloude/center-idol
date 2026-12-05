# CENTER

- Start at `systems/INDEX.md`, then open only the file needed.
- Two languages: every player-visible string is a key in `src/lang/en.js` and `src/lang/th.js`; logic uses keys only. Run `node tools/check-i18n.mjs` before finishing.
- After changing numbers or rules, run `node tools/sim.mjs 3000 smart` and update `systems/gameplay.md`.
- Update `systems/code-map.md`, `systems/todo.md` and `systems/roadmap.md` in the same turn as a change.
- Everything is fictional: no real agencies, groups, people or songs.
