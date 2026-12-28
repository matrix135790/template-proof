# Releases

A release is a snapshot of `main` with a name on it, so that months later anyone can say what the
client had on a given day and go back to it.

## Version numbers

`vMAJOR.MINOR.PATCH`, tagged on `main`:

- **MAJOR** (`v2.0.0`): the client's data or the way they work changes, or something they relied on
  stops working.
- **MINOR** (`v1.3.0`): a new screen, a new thing the app can do.
- **PATCH** (`v1.2.1`): a fix, a wording change, a speed-up. Nothing new to learn.

Start every project at `v0.1.0` while the client is still the only user, and move to `v1.0.0` when it
goes to real use.

## Cut a release

1. On `main`, with everything in [DEFINITION-OF-DONE.md](DEFINITION-OF-DONE.md) true, add the version
   section to `CHANGELOG.md`: `## [1.3.0] - 2026-12-28`, with the lines that go in it. Merge that as a
   pull request like any other change.
2. Tag the commit and push the tag:

   ```
   git switch main && git pull
   git tag -a v1.3.0 -m "v1.3.0"
   git push origin v1.3.0
   ```

3. On GitHub: **Releases → Draft a new release**, choose the tag, title it `v1.3.0`, and paste the
   `CHANGELOG.md` section as the notes. Publish it.
4. Open the deployed site and check the change is live. If it is not, the release is not done.

A tag is never moved and never deleted. A mistake is fixed by the next release, not by rewriting the
one the client already has.

## What is in a release

- The changelog section, which is the list of what the client gets.
- The tag, which is the exact code.
- The deployed site, which is what they see.
- Nothing else. No build files, no zips, no copies on a laptop: the repository and the deploy are the
  record.

## Rolling back

Deploy is a push to `main`, so the way back is a new commit that reverts the change:

```
git revert <commit>
```

Push it through a pull request like anything else. The site returns to the previous behaviour, and the
history shows both the mistake and the fix, which is what the client's record should show.

## Changelog, not commit log

The changelog is written for the person reading it: one line per change, in plain words, in the same
pull request that makes the change. `git log` is the detail; `CHANGELOG.md` is the story.
