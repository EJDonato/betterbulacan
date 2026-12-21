# Project structure and naming

Following these keeps the code easy to find for everyone. If something doesn't fit, ask in the issue or on Discord, then update this page in your PR.

## Folders

```
betterbulacan/
├── .github/            Issue and PR templates, and the /take /drop bot
├── data/               The site's information, as JSON files
│   └── schema/         Rules each data file must follow
├── docs/               Guides and decisions (you are here)
│   └── adr/            Architecture decision records
├── public/             Files served as they are: images, icons
├── scripts/            Small Node scripts run with npm, like the data check
└── src/
    ├── app/            Pages and routes only (Next.js App Router)
    ├── components/     Components used by more than one page
    │   └── ui/         shadcn/ui components, added with `npx shadcn@latest add`
    └── lib/            Shared code that isn't a component: site settings, data helpers
```

**Where does my file go?**

| You're adding                                  | Put it in                                             |
| ---------------------------------------------- | ----------------------------------------------------- |
| A new page                                     | `src/app/<route>/page.tsx`                            |
| A component used by only one page              | `src/app/<route>/_components/` next to that page      |
| A component used by two or more pages          | `src/components/`                                     |
| A shadcn/ui component                          | `src/components/ui/` (let the shadcn CLI add it)      |
| Code that reads `data/*.json` or other helpers | `src/lib/`                                            |
| A new kind of data                             | `data/<name>.json` + `data/schema/<name>.schema.json` |
| An image or icon                               | `public/`                                             |
| A guide or decision                            | `docs/` or `docs/adr/`                                |

Folders starting with `_` inside `src/app/` are private: Next.js doesn't turn them into pages.

Don't create a folder before it has a file in it.

## Naming

| Thing                    | Style                          | Example                              |
| ------------------------ | ------------------------------ | ------------------------------------ |
| Files and folders        | lowercase, dashes              | `site-header.tsx`, `source-note.tsx` |
| Components               | PascalCase                     | `SiteHeader`, `SourceNote`           |
| Page components          | PascalCase ending in `Page`    | `ServicesPage`, `LgusPage`           |
| Functions and variables  | camelCase                      | `getServices`, `lastChecked`         |
| Constants used site-wide | UPPER_CASE                     | `REPO_URL`, `NAV`                    |
| Types                    | PascalCase                     | `Service`, `Lgu`                     |
| Data files               | lowercase, plural              | `services.json`, `lgus.json`         |
| Data fields              | lowercase, underscores         | `last_checked`, `source_url`         |
| Data `id` values         | lowercase, dashes              | `city-of-malolos`                    |
| Branches                 | type, issue number, short name | `feature/22-source-note`             |

BetterGov.ph names component files in PascalCase (`Button.tsx`). We use lowercase with dashes, as Next.js and shadcn/ui do. When you copy a component from BetterGov, rename the file (`Button.tsx` becomes `button.tsx`) and keep the component name.

## Branches

Like BetterGov.ph, start the branch name with the kind of work. Then add the issue number, so the branch is easy to match to its task:

| Prefix     | For                          | Example                       |
| ---------- | ---------------------------- | ----------------------------- |
| `feature/` | A new page or feature        | `feature/15-services-list`    |
| `fix/`     | Something broken             | `fix/41-mobile-menu-overflow` |
| `data/`    | Adding or correcting data    | `data/5-lgu-list`             |
| `content/` | Writing or translation       | `content/7-about-text`        |
| `docs/`    | Guides, ADRs, README         | `docs/33-adr-setup`           |
| `chore/`   | Setup, dependencies, tooling | `chore/34-node-22`            |

## Routes (page addresses)

Addresses are public and get shared on Facebook and Messenger, so pick them carefully. Changing one later breaks old links.

- Lowercase words joined by dashes.
- A list page uses the same plural name as its data file: `/services` reads `services.json`, `/lgus` reads `lgus.json`.
- A detail page adds the entry's `id`: `/services/[id]`, `/lgus/[id]`.

| Page                    | Route           | Data                  |
| ----------------------- | --------------- | --------------------- |
| Home                    | `/`             |                       |
| Provincial Services     | `/services`     | `data/services.json`  |
| Municipalities & Cities | `/lgus`         | `data/lgus.json`      |
| Transparency            | `/transparency` | `data/documents.json` |
| About                   | `/about`        |                       |

Every page and its nav label is listed in `src/lib/site.ts`.

> **Not done yet:** the Municipalities & Cities page is still at `/lgu`, and existing pages still use the default name `Page`. Both change in #35, after #34 is merged. Build new LGU pages under `/lgus`.

## Pages

Each `page.tsx` exports a typed `metadata` and a default component named after the page:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Provincial Services" };

export default function ServicesPage() {
  // ...
}
```

## Commits

We follow [Conventional Commits](https://www.conventionalcommits.org/) with the standard type list, like BetterGov.ph (their commitlint uses `@commitlint/config-conventional`). Start with the type, an optional scope in brackets, then a short summary in plain English:

```text
feat(lgus): add LGU directory page
fix(data): correct the fee for the business permit
feat(data): add Malolos and Meycauayan to lgus.json
docs(content): write the About page intro
docs: add ADR for local-only checks
chore: pin Node 22 in .nvmrc
```

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `chore`, `build`, `revert`. Don't make up new types like `data:`, because the standard tooling rejects them. Use a scope instead: `(data)`, `(content)`, `(services)`, `(lgus)`.
- New data is `feat(data)`. A correction is `fix(data)`.
- Lowercase after the colon, no full stop, under about 70 characters.
- One idea per commit is ideal. Don't worry about it too much: maintainers can squash when merging.
- People only. Don't add AI tools as authors or co-authors. See [ADR 0003](adr/0003-no-ai-agents-as-contributors.md).

## Editor settings

`.editorconfig` (the same as BetterGov.ph's) sets UTF-8, 2-space indents, LF line endings and a final newline, and `.gitattributes` keeps LF line endings in git on every OS. `.nvmrc` pins Node 22: run `nvm use` or `fnm use` before `npm install`.

Prettier and ESLint move to BetterGov.ph's settings (single quotes, 80 columns, no lint warnings) in #35. Until then, `npm run format` uses the current `.prettierrc`.
