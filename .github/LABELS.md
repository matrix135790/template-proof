# Labels

The same labels in every project, so a board or a search means the same thing everywhere. Create
them once in a new project:

```
npm run labels
```

`scripts/setup-labels.sh` creates this set with the GitHub CLI (`gh auth login` first). Re-running it
is safe: it updates a label that already exists.

| Label               | Use it for                                                             |
| ------------------- | ---------------------------------------------------------------------- |
| `client-request`    | Something the client asked for. One issue per request.                 |
| `bug`               | Something is broken.                                                   |
| `triage`            | Not decided yet: needs a size, an owner or a question to the client.   |
| `in-progress`       | Someone is working on it now.                                          |
| `blocked`           | Cannot move until something outside us changes. Say what in a comment. |
| `waiting-on-client` | Answered or asked; the next move is the client's.                      |
| `release`           | Goes into the next release. Everything else waits.                     |

Two issue templates use them: **Client request** and **Bug**, both in `.github/ISSUE_TEMPLATE/`.
Blank issues are off, so every issue starts from one of the two and arrives with the facts the work
needs.

## How an issue moves

`triage` → `in-progress` → closed. Add `blocked` or `waiting-on-client` when the work stops for a
reason outside us, and say in a comment what it is waiting for. `release` marks what ships next; the
rest stays open until it does.

Close an issue when the definition of done holds, and say in a comment what was checked. The issue is
the record: a closed issue with no comment on how it was verified is not finished work.
