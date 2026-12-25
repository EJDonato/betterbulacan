# Contributing to Better Bulacan

Thanks for helping! Better Bulacan is a volunteer, nonpartisan community project. **Nobody is assigned work and nobody is pressured to contribute.** Pick what you want, when you can.

You don't need to be a developer. We also need help with **data** (gathering and checking government info), **content** (writing and translating), **design** and **testing**.

## How it works (the short version)

1. **Browse the free tasks** in the [issues list](https://github.com/EJDonato/betterbulacan/issues?q=is%3Aissue%20state%3Aopen%20no%3Aassignee). No assignee means it is free to take.
2. **Pick one that's free** (no assignee) and comment **`/take`**. A bot assigns it to you.
3. **Do the work**, run `npm run check`, and open a pull request (PR). Write `Closes #123` in the PR so the task closes when it's merged.

> **Open an issue first.** Every pull request starts from an issue, even small fixes. If there isn't one for your work, [open one first](https://github.com/EJDonato/betterbulacan/issues/new/choose) and say what you plan to change and why. You don't need to wait for approval to start. A maintainer decides what gets merged when reviewing the PR.

4. **Changed your mind or got busy?** Comment **`/drop`**. That's completely fine, the task just goes back to the pool.

## Taking and dropping a task

You claim a task by writing a comment on its issue. A bot reads it and does the rest.

| Comment | What happens                                                    |
| ------- | --------------------------------------------------------------- |
| `/take` | The bot assigns the task to you and replies to confirm.         |
| `/drop` | The bot removes you from the task and it goes back to the pool. |

**To take a task**

1. Open an issue that has no assignee.
2. Write `/take` as a comment, on its own at the start of the comment. Nothing else is needed.
3. Wait a few seconds. The bot reacts with a rocket and replies "It's yours". Your name now shows under **Assignees**.

**What the bot may say instead**

- _The task is already taken._ Someone else is assigned. Pick another task, or ask in the issue if they'd like help.
- _The task is closed._ Choose an open one.
- _It couldn't assign you._ A maintainer will assign you manually.

**To drop a task**

Write `/drop` as a comment. The bot unassigns you and the task is open for others again. No explanation needed.

**Good to know**

- The bot only works on issues, not on pull requests.
- It only reads comments that start with `/take` or `/drop`. Anything else is ignored.
- Want to try it first? Use the practice issue, "Test: try the claim bot".
- A bot can't read your mind. If you stop working on a task, `/drop` it so someone else can pick it up.

## Picking a task

Labels help you find something that fits:

| Label                                                             | Meaning                                                            |
| ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| `good first issue`                                                | Small and well explained. Start here.                              |
| `help wanted`                                                     | We'd especially like a hand with this one.                         |
| `mvp`                                                             | Part of the first version of the site                              |
| `type: feature` / `type: data` / `type: content` / `type: design` | The kind of work: code, data, writing or design                    |
| `bug` / `type: data-error` / `type: idea`                         | Reports from anyone: something broken, wrong info, or a suggestion |

**No assignee = free to take.** If someone is assigned, they're working on it or about to start.

**A few simple rules**

- **Comment `/take` before you start**, so your name is on the task. The **Assignees** list is how everyone sees who is doing, or about to do, each one.
- There's **no limit** on how many tasks you can take. Only take what you're working on or plan to start soon, so there's always something left for others.
- If you can't continue, comment `/drop` or just say so. No explanation needed.
- If a task has had **no update for 14 days**, a maintainer may ask in the issue and then free it up for others. It's not a penalty, you can take it again anytime.
- Unsure about a task? Ask in the issue or on [Discord](https://discord.gg/Wm3cD96hWR) before you start.

## Making a pull request

**New to GitHub?** You don't need write access. Fork the repo, make your change on your fork, then open a PR. GitHub's [first contribution guide](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project) walks through it.

For code:

```bash
git clone https://github.com/YOUR-USERNAME/betterbulacan.git
cd betterbulacan
npm install
npm run dev
```

Then:

- Make sure there's an issue for your work, and that you've taken it with `/take`.
- Create a branch that starts with the kind of work and the issue number, for example `feature/42-service-detail-page` or `data/5-lgu-list` ([all prefixes](docs/project-structure.md#branches)).
- Write commit messages in [Conventional Commits](https://www.conventionalcommits.org/) style, like BetterGov.ph: `feat(services): add service detail page`, `feat(data): add Malolos to lgus.json`.
- Follow the folders and naming in [docs/project-structure.md](docs/project-structure.md).
- Keep PRs small: one task per PR.
- Build **mobile-first**.
- Do the [three checks](#three-checks-before-a-pr) below.
- **Run `npm run check` on your computer** and fix anything it reports. We don't add tests or CI checks to the repo, except the data check, which GitHub runs on PRs that change `data/` ([why](docs/adr/0002-checks-run-locally-not-in-ci.md)). Test whatever you like on your computer, but leave test files out of the PR.
- **Credit people only, and disclose AI help.** You're welcome to use AI tools, but don't list them as authors or co-authors. Remove lines like `Co-Authored-By: Claude …` or "Generated with …" before you commit. If an AI tool helped, tick the box and name it in the PR's "AI disclosure" section, as BetterGov.ph asks ([why](docs/adr/0003-no-ai-agents-as-contributors.md)).
- Fill in the PR template.

For data and content, you can edit files directly in the GitHub website (press `.` on the repo or the pencil icon on a file). If GitHub isn't your thing, post what you found in Discord and someone will help get it in.

### Three checks before a PR

Do these on your computer. If one fails, fix it and do all three again before you open the PR or start another task.

1. **Code:** run `npm run check`.
2. **Visual:** look at every page you changed, at phone size (375px wide) and desktop size.
3. **Interaction:** use what you changed. Click the links and buttons, fill in the fields, go through it with only the keyboard, then try Back and reload.

Only changing data, or a file that isn't a page? The first check is enough. If you edit data on the GitHub website, the data check runs for you.

Can't do one of them? Say so in the PR and a reviewer will help.

## Data rules

Getting the data right matters more than anything else here.

- **Always include the source**: the link to the official document or page.
- **Add the date you checked it.**
- Copy information as written in the official source. Don't guess or fill in gaps.
- If two sources disagree, note both in the issue and let a second volunteer check.
- Every data PR is cross-checked by another volunteer before merging.

## Reporting wrong or outdated info

Anyone can [report an error](https://github.com/EJDonato/betterbulacan/issues/new?template=data-error.yml). No coding needed.

## Code of conduct

Be kind and respectful. This is a nonpartisan project: no campaigning, no promoting politicians or parties, and no personal attacks. Questions are always welcome.

## Questions?

Ask on [Discord](https://discord.gg/Wm3cD96hWR) or in the issue. Thanks again!
