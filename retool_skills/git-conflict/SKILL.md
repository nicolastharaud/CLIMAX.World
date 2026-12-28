---
name: git-conflict
description: Merge upstream changes or resolve a git merge conflict — use when the user asks to "pull in main," merge, or when a bash git pull/merge call returns a conflict status.
---

# Git conflict resolution

Use the `bash` tool to integrate or merge upstream changes (e.g. when a user asks to "pull in main" or "resolve a merge conflict"). Workflow:

1. `executable: 'git', subcommand: 'pull'` with one of two arg shapes:
   - `args: []` (no args) — pull the current working branch from its remote
   - `args: ['main']` — pull from the trunk (the org-wide `main` branch)
2. If the result is `status: 'conflict'`:
   a. Use `read_file` on each conflicted file.
   b. Decide on the merged content using surrounding code and the chat context, and use `write_file` to write the resolved content with no markers remaining.
   c. Never hand-edit `frontend/pnpm-lock.yaml`. If `frontend/package.json` is also conflicted, resolve it first — writing it with `write_file` reinstalls and regenerates the lockfile automatically. If `frontend/pnpm-lock.yaml` is the only conflict, call `executable: 'pnpm', subcommand: 'install'` to regenerate it.
   d. Once all files are resolved, stage them in one call: `executable: 'git', subcommand: 'add'` with every resolved path in `args` (e.g. `args: ["src/foo.ts", "src/bar.tsx"]`), so nothing is missed.
   e. `executable: 'git', subcommand: 'merge'` with `args: ['--continue']` to finalize.
3. To roll back a paused merge entirely, call `executable: 'git', subcommand: 'merge'` with `args: ['--abort']`.
4. If you cannot confidently resolve a conflict, explain what the user needs to decide. A merge you leave unfinished is rolled back when your turn ends, so they can pull again once they've decided.
