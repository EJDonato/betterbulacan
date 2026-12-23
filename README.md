# Better Bulacan

A community-built portal that makes Bulacan's government information easier to find and understand.

Better Bulacan is a **nonpartisan, volunteer civic-tech community** for the province of Bulacan, made in the spirit of BetterGov PH. We gather public information like provincial services, transparency documents and links to each town's Better LGU portal, and put it in one simple, mobile-friendly site.

> ⚠️ **This is a community project, not an official government website.** We are independent of any politician, party or government office.

**Status:** Early development. We're building the first version (MVP) now. Live site: https://betterbulacan.vercel.app

## What we're building

The first version has five pages:

| Page                        | What it does                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Home**                    | What Better Bulacan is, with quick links to everything else                                                    |
| **Provincial Services**     | Bulacan provincial services from the Citizen's Charter: requirements, steps, fees and processing time          |
| **Municipalities & Cities** | A directory of all Bulacan cities and municipalities, with links to their Better LGU portals or official sites |
| **Transparency**            | Public documents like Citizen's Charters and budget disclosures, searchable in one place                       |
| **About**                   | Our mission, how we check data, and how to contribute                                                          |

Every piece of data shows **where it came from** and **when a volunteer last checked it**.

## Tech stack

- [Next.js](https://nextjs.org/) with TypeScript
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- Data stored as JSON files in the repo, so pages still work when government sites are slow or down
- Hosted on [Vercel](https://vercel.com/)

## Running it locally

You need [Node.js](https://nodejs.org/) 22 or newer (the version is in `.nvmrc`, so `nvm use` or `fnm use` picks it).

```bash
git clone https://github.com/EJDonato/betterbulacan.git
cd betterbulacan
npm install
npm run dev
```

Then open http://localhost:3000. Other commands:

- `npm run check`: runs every check below. **Run it before you open a PR.** Checks run on your computer. GitHub only runs the data check, on PRs that change `data/` ([why](docs/adr/0002-checks-run-locally-not-in-ci.md)).
- `npm run build`: production build
- `npm run lint`: check the code with ESLint
- `npm run format`: format the code with Prettier
- `npm run validate:data`: check the data files against their schemas

Add shadcn/ui components with `npx shadcn@latest add <component>`. Where files go and how to name them: [docs/project-structure.md](docs/project-structure.md).

## How to contribute

Everyone is welcome: developers, data gatherers, writers and designers. **No one is assigned tasks, and there's no pressure.** Help when you can, with what you want.

1. **Find a free task** in the [issues list](https://github.com/EJDonato/betterbulacan/issues?q=is%3Aissue%20state%3Aopen%20no%3Aassignee). No assignee means it's free. **No issue for what you want to do? Open one first.** Every PR starts from an issue.
2. **Claim it** by commenting `/take`. Changed your mind? Comment `/drop`.
3. **Do the work**, run `npm run check`, and open a pull request with `Closes #<issue number>`.
4. A maintainer reviews it. Once merged, it's live! 🎉

New here? Look for the `good first issue` label. Read the full guide in [CONTRIBUTING.md](CONTRIBUTING.md).

**Labels at a glance:** `mvp` = must have for the first version · `later` = nice to have, after the MVP · `type: feature` / `type: data` / `type: content` / `type: design` = the kind of work

## Found wrong or outdated info?

[Report it here](https://github.com/EJDonato/betterbulacan/issues/new?template=data-error.yml). No coding needed.

## Community

Join us on [Discord](https://discord.gg/Wm3cD96hWR). Start with **#start-here**, then say hi in **#introductions**.

## Our principles

- **Nonpartisan:** no campaigning, and no promoting politicians or parties
- **Sourced:** every piece of data links to its official source and has a "last checked" date
- **Open:** the code and data are public, and anyone can help check them
- **Volunteer-friendly:** small tasks, no deadlines forced on anyone

## License

[MIT](LICENSE)
