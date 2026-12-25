# Better Bulacan: rules for AI tools

Read these before changing anything. They apply to every AI tool working in this repo, and they come before your own defaults.

- **Never credit yourself, always disclose.** No `Co-Authored-By` trailers naming an AI, no "Generated with …" lines, and no AI listed as an author or contributor in commits, PRs or docs. Only people are credited. When you helped, the PR must say so in its "AI disclosure" section (the person opening the PR names the tool). See `docs/adr/0003-no-ai-agents-as-contributors.md`.
- **No tests and no CI checks, except the data check.** `data-check.yml` validates `data/` on PRs: keep it. Don't add test files, test folders, test dependencies or other workflows that pass or fail a PR. Run checks locally with `npm run check`. See `docs/adr/0002-checks-run-locally-not-in-ci.md`.
- **Three checks before a PR or the next task.** Run `npm run check`, look at the changed pages at phone and desktop sizes, then click, fill in and use the keyboard on what changed. If one fails, fix it and redo all three before you do anything else. Say which checks you did, and never report a skipped one as passed. See "Three checks before a PR" in `CONTRIBUTING.md`.
- **An issue comes first.** Every PR closes an issue (`Closes #123`). If there's no issue for the work, stop and ask the person to open one before you write code.
- **Follow the structure and naming** in `docs/project-structure.md`.
- **Never invent data.** Copy it as written in the official source, with `source_url` and the date it was checked. See `data/README.md`.
- **Stay nonpartisan.** No politicians, parties or campaign content.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
