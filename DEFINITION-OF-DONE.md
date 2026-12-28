# Definition of done

What must be true before anything ships, for every change, in every project. If one line is not
true, the work is not done, whatever it looks like on screen.

## Every change

- [ ] The change is in a pull request, not pushed straight to `main`.
- [ ] `test` passes: the tests on the sources, the same tests on the built site, the formatting, and
      ESLint.
- [ ] `secrets` passes: nothing that looks like a credential is in the history.
- [ ] `lighthouse` passes on the built site: performance, accessibility, best practices and weight
      inside the thresholds.
- [ ] A test covers the new behaviour, or the pull request says in one line why a test cannot.
- [ ] `CHANGELOG.md` has a line for it, in the same pull request.
- [ ] The page was looked at on a phone, not only on a laptop: the size the client actually uses.
- [ ] The words the client will read are in the client's language, and read as if a person wrote
      them. No placeholder text, no "TODO", no lorem ipsum.
- [ ] Nothing was turned off to make a check pass. If a check had to change, the pull request says
      why.

## Before a client sees it

- [ ] `PRIVACY.md` and `TERMS.md` are filled in with this project's real details, not the template's
      placeholders.
- [ ] What the app stores, and where, is written down, and matches what the app actually does.
- [ ] Analytics, error reporting and cookies are either absent or described in `PRIVACY.md`.
- [ ] The address in the README is the live one, and it opens on a phone.
- [ ] The labels exist (`npm run labels`), and the open issues say what is left.

## Before a release

- [ ] Everything above holds on `main`.
- [ ] `CHANGELOG.md` has a section for the version, with the date.
- [ ] The version tag is pushed and the release is created, as [RELEASES.md](RELEASES.md) says.
- [ ] The deployed site was opened after the deploy finished, and shows the change.

## When something does not hold

Say so, in the pull request or the issue, and say what it would take. Shipping a known gap silently is
the one thing that is never done: a client who finds it later trusts everything else less.
