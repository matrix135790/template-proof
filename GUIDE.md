# Guide

How to work in a project made from this template. Short on purpose: the checks do most of the work.

## Run it

```
npm ci                      # once, and after any dependency change
npx playwright install chromium   # once, the browser the tests drive
npm start                   # http://127.0.0.1:4173
npm test                    # everything, in a real browser, at two phone sizes
npm run build               # the minified site, in _site
npm run test:site           # build, then run the same tests against it
npm run lint                # ESLint: bugs, not formatting
npm run format              # Prettier writes the files
```

`npm test` starts `serve.js` by itself. If a server is already running on 4173, the tests use it.

## Change it

1. Make a branch: `git switch -c fix/what-it-does`.
2. Change the page, and add or change a test that would have caught the problem.
3. Run `npm test`, `npm run lint` and `npm run format:check` before pushing.
4. Open a pull request. Wait for `test`, `secrets` and `lighthouse` to pass, then merge.
5. Add the line to `CHANGELOG.md` in the same pull request. Every change gets one line.

Merging to `main` deploys. There is no second step and no manual upload.

## When a check fails

- **A test fails.** Read the failing step: it names the screen and what it expected. Fix the page, not
  the assertion, unless the assertion was wrong about what the app should do. If the app's behaviour
  really has changed, change the test in the same commit and say why in the pull request.
- **The accessibility scan fails.** The report names the rule, the element and the impact. Serious and
  critical findings are barriers: fix them. Moderate and minor ones are attached to the run, not
  blocking, and are judgement calls.
- **Lighthouse fails.** The log prints what each run measured. Performance is usually page weight,
  fonts, or a script that blocks the first paint; accessibility is usually contrast or a missing
  label. The thresholds are in `lighthouserc.json`; raise them deliberately, not to get a run green.
- **The secret scan fails.** A credential is in the history, not only in the latest commit. Remove it
  from the code, rotate the credential (it is compromised the moment it is pushed), then clean the
  history. Do not add an allowlist entry for a real secret.
- **The formatting check fails.** Run `npm run format` and commit the result.
- **Lint fails.** ESLint reports bugs, not style: a name that does not exist, a branch that can never
  run, a `==` that compares the wrong types, an `eval`. Fix the code. If a rule is genuinely wrong for
  this project, change `eslint.config.js` in its own pull request and say why in the description.
- **The deploy fails.** Usually Pages: open Settings → Pages and check the source is GitHub Actions.
  A failed build leaves the last good site live, so nothing is broken for the client.

## Ship it

Before you call work finished, walk [DEFINITION-OF-DONE.md](DEFINITION-OF-DONE.md). When it holds,
tag the release as [RELEASES.md](RELEASES.md) says.

## Hand off

The client gets: the address, a short note on what the app stores and where (from `PRIVACY.md`), and
the repository. Nothing else lives on a laptop: the site builds from the repository, and the checks
are the same on any machine.
