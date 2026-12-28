# Changelog

Every change to this project gets a line here, in the same pull request that makes it. Newest first.
The format is [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); the versions are
[semantic](https://semver.org/), and [RELEASES.md](RELEASES.md) says how one is cut.

## [Unreleased]

### Added

- The template itself: one page, one test, and the pipeline that checks both.

## [0.1.0] - 2026-12-28

### Added

- The page (`index.html`), served locally by `serve.js`.
- Browser tests at two phone sizes, an accessibility scan with axe-core, and the same tests against
  the built site.
- Workflows: `test`, `secrets` (gitleaks), `lighthouse` (Lighthouse CI gate), `deploy` (GitHub Pages).
- Dependabot for npm packages and actions, Prettier, ESLint with the bug-catching rules, and a
  gitleaks config.
- Docs: this changelog, `GUIDE.md`, `DEFINITION-OF-DONE.md`, `RELEASES.md`, `PRIVACY.md`, `TERMS.md`.
- Issue templates for a client request and a bug, and the label set in `.github/LABELS.md`.

### Notes

- A project made from this template starts its own history here. Replace the `0.1.0` section with the
  project's first real entry.
- Pages is a repository setting: turn it on once per project (Settings → Pages → Source: GitHub
  Actions). The workflow token cannot create the Pages site, so the first deploy fails until it is on.
