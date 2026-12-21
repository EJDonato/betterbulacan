# Contributing to Better Bulacan

Thanks for helping! Better Bulacan is a volunteer, nonpartisan community project. **Nobody is assigned work and nobody is pressured to contribute.** Pick what you want, when you can.

You don't need to be a developer. We also need help with **data** (gathering and checking government info), **content** (writing and translating), **design** and **testing**.

## How it works (the short version)

1. **Browse the free tasks** in the [issues list](https://github.com/EJDonato/betterbulacan/issues?q=is%3Aissue%20state%3Aopen%20no%3Aassignee). No assignee means it is free to take.
2. **Pick one that's free** (no assignee) and comment **`/take`**. A bot assigns it to you.
3. **Do the work** and open a pull request (PR). Write `Closes #123` in the PR so the task closes when it's merged.
4. **Changed your mind or got busy?** Comment **`/drop`**. That's completely fine, the task just goes back to the pool.

## Picking a task

Labels help you find something that fits:

| Label | Meaning |
| --- | --- |
| `good first issue` | Small and well explained. Start here. |
| `help wanted` | We'd especially like a hand with this one. |
| `mvp` | Part of the first version of the site |
| `type: feature` / `type: data` / `type: content` / `type: design` | The kind of work: code, data, writing or design |
| `bug` / `type: data-error` / `type: idea` | Reports from anyone: something broken, wrong info, or a suggestion |

**No assignee = free to take.** If someone is assigned, they're working on it.

**A few simple rules**

- Take **up to 2 tasks at a time**, so there's always something left for others.
- If you can't continue, comment `/drop` or just say so. No explanation needed.
- If a task has had **no update for 14 days**, a maintainer may ask in the issue and then free it up for others. It's not a penalty, you can take it again anytime.
- Unsure about a task? Ask in the issue or on our Discord (ask a maintainer for the invite) before you start.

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

- Create a branch named after the issue, for example `42-service-detail-page`.
- Keep PRs small: one task per PR.
- Build **mobile-first** and check the page on a phone-sized screen.
- Fill in the PR template.

For data and content, you can edit files directly in the GitHub website (press `.` on the repo or the pencil icon on a file). If GitHub isn't your thing, post what you found in Discord and someone will help get it in.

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

Ask on our Discord (ask a maintainer for the invite) or in the issue. Thanks again!
