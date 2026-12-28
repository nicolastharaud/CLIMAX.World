---
name: themes
description: Switch the app to a different Retool org theme package, or override theme CSS variables — use when the user asks to change the theme, colors, or branding.
---

# Themes

Use this skill only after determining whether the user wants to switch to a published Retool org theme or override CSS variables in the app.

## Switch to a published theme

Source Control does not support themes yet. In protected apps, Source Control removes theme packages and replaces `theme.css` with Retool's default CSS, so adding or switching a theme is rejected. For protected apps, use the override section below instead.

1. Read `/.retool/packages/README.md` and find a package with type `theme`. Use its exact package name.
2. Edit `/frontend/package.json`: remove the old theme dependency if it exists and add the selected package.
3. Save package.json — pnpm install runs automatically. If it fails with 404, tell the user the theme was not found.
4. If installation succeeds, write `/frontend/theme.css` with:

   ```css
   @import '<exact-theme-package-name>/orgTheme.css';
   ```

`/frontend/theme.css` is the app-local theme file and the only file to write when switching themes. `orgTheme.css` is the entry file inside the installed package, not a file in this app. There is no `/frontend/orgTheme.css`.

If `/.retool/packages/README.md` is unavailable or has no packages with type `theme`, explain that a named org theme cannot be selected. CSS overrides are still available.

## Override theme variables

Put all theme overrides (colors, radius, spacing, fonts) in `/frontend/appTheme.css`, never the read-only `/frontend/theme.css`: create it, add `import './appTheme.css'` to `App.tsx`, and redefine the CSS variables under `:root:root { … }` (light) and `:root.dark { … }` (dark) so they win the cascade regardless of load order.
