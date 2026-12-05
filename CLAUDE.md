# CENTER

- Start at `systems/INDEX.md`, then open only the file needed.
- Two languages: every player-visible string is a key with Thai and English text (`src/lang/*.js`, or side by side in an event pack under `src/data/packs/`); logic uses keys only. Run `node tools/check-i18n.mjs` before finishing.
- After changing numbers or rules, run `node tools/sim.mjs 3000 smart` and update `systems/gameplay.md`.
- Update `systems/code-map.md`, `systems/todo.md` and `systems/roadmap.md` in the same turn as a change.
- Everything is fictional: no real agencies, groups, people or songs.
