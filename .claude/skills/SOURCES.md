# Design skills used on this project

Vendored copies (read-only reference; update from upstream, do not edit here).

| Skill | Upstream | Notes |
|---|---|---|
| taste-skill | https://github.com/Leonxlnx/taste-skill (skills/taste-skill) | large photo/object/layout/icon asset folders removed to keep the repo small |
| web-design-guidelines | https://github.com/vercel-labs/agent-skills (skills/web-design-guidelines) | rules pinned in references/command.md |
| image-to-code | https://github.com/Leonxlnx/imagegen-skills (skills/image-to-code) | needs an image generator to be useful |
| playwright-cli | https://github.com/microsoft/playwright-cli (skills/playwright-cli) | install the CLI: `npm i -g @playwright/cli` |
| awwwards, jury | https://github.com/juliobsz/skills | installed with `npx skills add juliobsz/skills -a claude-code --copy` (see skills-lock.json) |
| hallmark | https://github.com/Nutlope/hallmark | installed with `npx skills add nutlope/hallmark -a claude-code --copy`; optional: `npm i -g puppeteer-core` for render checks; edit-time hook not installed |
| clone-site, dom-clone, shader-extract, remix-site | https://github.com/cth9191/site-clone | copied from skills/ as the README says (all four needed) |

Design references: `.claude/design-md/<brand>.md` — the DESIGN.md files from https://github.com/VoltAgent/awesome-design-md (README: copy one into the project root when you want an agent to follow it). None is active for PoTiPa.

React Bits: `components.json` registers `@react-bits`; `.mcp.json` adds the shadcn MCP server (`npx shadcn@latest mcp init --client claude`). Add components with `npx shadcn@latest add @react-bits/<Name>-TS-TW` or ask the agent via the MCP.
MCP, configured per user: 21st MCP — https://21st.dev/mcp (needs an API key).

## Added 2026-12-07

| Skill | Upstream | Notes |
|---|---|---|
| impeccable | https://github.com/pbakaus/impeccable (.claude/skills/impeccable) | `npx impeccable install` could not reach impeccable.style from the build box, so the Claude provider folder was copied from the repo. The engine binary downloads itself from GitHub Releases on first run. Design hook on: `.claude/settings.json` + `.impeccable/config.json` (`impeccable hooks off` to stop it). |
| oil-motion | https://github.com/oil-oil/oil-motion | `npx skills add oil-oil/oil-motion -a claude-code --copy`; generation needs its own API key (see its references/api-key-setup.md) |
| animate | https://github.com/cth9191/animate (plugins/animate/skills/animate) | copied by hand as the README says; needs Playwright + Chromium and ffmpeg |
| blender-to-web, blender-by-parts | https://github.com/cth9191/blender-to-web | `python install.py --skills-dir .claude/skills`; needs Blender 5.x; for the web tools run `npm install` in `.claude/skills/blender-to-web/scripts` |
| AnyMachine | https://github.com/apekshik/anymachine | not a skill: a Blender pipeline. Its PIPELINE.md and README are in `.claude/references/anymachine/` |
