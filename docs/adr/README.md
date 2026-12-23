# Decisions (ADRs)

An ADR (architecture decision record) is a short note about a choice we made on purpose. It explains why, so nobody undoes it by accident later.

Write one only when a choice is **hard to undo**, **would surprise a new contributor**, and **had real alternatives**. Small or obvious choices don't need one.

## Decisions so far

| #                                              | Decision                                    |
| ---------------------------------------------- | ------------------------------------------- |
| [0001](0001-data-as-json-files-in-the-repo.md) | Data lives as JSON files in the repo        |
| [0002](0002-checks-run-locally-not-in-ci.md)   | Checks run locally, except the data check   |
| [0003](0003-no-ai-agents-as-contributors.md)   | AI tools are never credited as contributors |

## Adding one

1. Copy the template below into `docs/adr/`, numbered one higher than the last file: `0004-short-title.md`.
2. Keep it short. A paragraph is often enough.
3. Add it to the table above in the same PR.

To change an old decision, don't edit it. Write a new ADR and set the old one's status to `Superseded by 00NN`.

```md
# Short title of the decision

**Status:** Accepted · **Date:** YYYY-MM-DD

What the situation was, what we decided, and why.

## Other options we considered

(Optional. Only if someone is likely to suggest them again.)

## What this means

(Optional. Only if the effects aren't obvious.)
```
