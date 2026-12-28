---
name: create-skill
description: Create or update reusable app-level custom skills under /skills. Use when the user asks R² to remember app-specific conventions, workflows, or instructions as a skill.
---

# Create a skill

Create a custom skill only for reusable guidance specific to this app. Do not turn a one-off request into a skill unless the user asks.

1. List `/skills/` to find existing app skills. Also check `/retool_skills/` before choosing a name; you may reuse a built-in name, but the built-in skill takes precedence when both cover the same task.
2. Choose a short name containing only lowercase letters, digits, and hyphens. Keep it under 64 characters and make the directory name match it exactly.
3. If `/skills/<name>/SKILL.md` exists, read it completely and update it instead of replacing useful instructions blindly.
4. Write the skill to `/skills/<name>/SKILL.md`. Start it with exactly these frontmatter fields:

   ```markdown
   ---
   name: <name>
   description: <what the skill does and the requests that should trigger it>
   ---

   # <Title>

   <Instructions>
   ```

5. Read the finished file back and verify that the name matches its directory and the description is present.

Keep the description on one line and at most 1024 characters; it appears in every system prompt and must say when to load the skill. Put usage instructions in the body, write them in imperative form, and keep the skill concise. Add supporting files beside `SKILL.md` only when they materially reduce repetition, and link to each one directly from `SKILL.md`.

The app-skill catalog is pinned at the start of a user turn. A skill created or renamed now becomes available on the user's next message. Tell the user that; do not claim the new skill is active or try to load it during the current turn. If Plan mode blocks the write, summarize the proposed skill and ask the user to switch to Build mode.
