# Tests and checks run locally, except the data check

**Status:** Accepted · **Date:** 2026-12-21

We don't add tests, test files or CI checks (GitHub Actions that pass or fail a pull request) to the repo, with one exception: the data check, which validates `data/`. Before opening a PR, contributors run the checks on their own computer with `npm run check`. Reviewers do the same before merging.

Most volunteers are new to coding, and a red ❌ from a bot on their first PR is discouraging and hard to understand. Pull requests from forks also can't get bot comments, so a CI check fails without saying why. A failed check also leaves the decision with a bot, when it should be a person's call. The project is small enough for a reviewer to run the checks in seconds.

The data check is different. Most data PRs come from volunteers editing JSON by hand, often on the GitHub website, where they can't run anything. `data-check.yml` checks the files against their schemas, and catches duplicate ids and documents that point to a missing LGU. It runs on every PR that touches `data/`, including PRs from forks.

## What `npm run check` runs

| Script                  | What it checks                                   |
| ----------------------- | ------------------------------------------------ |
| `npm run lint`          | Code problems (ESLint)                           |
| `npm run format:check`  | Formatting (Prettier). Fix with `npm run format` |
| `npm run validate:data` | Data files against their schemas                 |
| `npm run build`         | The site builds                                  |

## Other options we considered

- **Do what BetterGov.ph does.** The movement's main repo has unit, end-to-end and accessibility tests, plus CI workflows that build, test and check the data on every PR. That suits a large national site with many maintainers. Here it would add tooling and red ❌ marks for a small volunteer team. We follow BetterGov's design and conventions, but from its CI we keep only the idea of a data check.
- **Git hooks (husky and lint-staged), as BetterGov.ph uses.** They run on the contributor's computer, but they add dependencies, and they don't run for people who edit files on the GitHub website. We may revisit this when the project grows.

## What this means

- No `*.test.*` or `*.spec.*` files, no test folders, and no workflows in `.github/workflows/` that pass or fail a PR, other than `data-check.yml`. If you want to test something, test it on your computer and leave it out of the PR.
- Helper bots that don't pass or fail a PR are fine. One example is the `/take` and `/drop` bot in `claim-task.yml`.
- The PR template asks you to confirm you ran `npm run check`.
- PRs should still say `Closes #123`. The PR template asks for it, and reviewers check it.
