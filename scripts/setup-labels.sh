#!/usr/bin/env bash
# Creates the label set from .github/LABELS.md in the repository you are in.
# Needs the GitHub CLI signed in (`gh auth login`); run it once in a new project.
# --force updates a label that already exists instead of failing, so re-running is safe.
set -euo pipefail

gh label create client-request --color 1D76DB --description "Asked for by the client" --force
gh label create bug --color D73A4A --description "Something is broken" --force
gh label create triage --color FBCA04 --description "Not decided yet: needs a size and an owner" --force
gh label create in-progress --color 0E8A16 --description "Someone is working on it" --force
gh label create blocked --color B60205 --description "Cannot move until something outside us changes" --force
gh label create waiting-on-client --color C5DEF5 --description "Answered; waiting for the client" --force
gh label create release --color 5319E7 --description "Part of the next release" --force

echo "labels are set up"
