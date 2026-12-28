---
title: Latest openpilot, built for Ford
description: You don't need a custom fork anymore. BluePilot now takes in sunnypilot's changes every day, automatically. Here is how that works and what still takes time.
sidebar:
  order: 9
---

BluePilot used to run a long way behind sunnypilot. That is no longer true. BluePilot's development code now picks up
sunnypilot's changes within about a day, automatically. If you moved to a custom fork to get newer sunnypilot features
on your Ford, this page explains why you may not need it anymore.

## A little history

Three projects build on each other:

1. **openpilot** is comma's software. It has the driving models and the core of the system.
2. **sunnypilot** starts from openpilot and adds its own features, such as MADS, the Model Selector and speed limit
   tools.
3. **BluePilot** starts from sunnypilot and adds what Ford vehicles need: BluePilot's own steering control, the Ford
   speed control extras, the BluePilot screens and more.

So anything new from comma or sunnypilot has to travel down that development chain before reaching BluePilot.
"Syncing" is the name for bringing those changes in.

### The problem

A released version does not take in new sunnypilot or openpilot changes. That was true for bp-1.0 and it is still
true today: once a release is out, it stays as it is, and newer upstream code comes with the next release. (The
[version history](/blog/bluepilot-version-history/) walks through each one.)

The problem was the work between releases. From bp-1.0 through bp-7.0, each new release meant catching up with
everything comma and sunnypilot had done since the last one, in one go. That was slow because BluePilot's Ford changes
were written directly into sunnypilot's files. Every time sunnypilot changed one of those files, a person had to sort
out the two sets of edits by hand, line by line. With thousands of upstream changes a year, that became a large job
that was done once per release. It took weeks to sort out, and comma and sunnypilot kept moving the whole time, so by
the time the work was finished BluePilot was already several weeks behind again. In the end it meant slower releases.

### What that meant for releases

- A new driving model, a new comma device or a fix from sunnypilot reached BluePilot users only with the next
  BluePilot release.
- Each release was a big jump: months of upstream changes and months of BluePilot changes arriving together. A big
  jump is harder to test, and when something drove worse it was harder to tell which change caused it.
- People who needed newer code did not wait. They built custom forks, or borrowed someone else's.

### Where bp-sunnypilot came from

bp-sunnypilot is a separate story, and it shows the same problem from another side. After BluePilot 7.0, comma started
shipping devices with a newer AGNOS, the operating system the device runs. BluePilot 7.0 could not install on those
devices: it needed the older AGNOS, the device could not go back to it automatically, and the install simply failed.
New owners had no way to get started.

The answer was bp-sunnypilot: sunnypilot with BluePilot's steering control built in. It gave new owners something they
could install right away and a good Ford experience on their comma, while the work on syncing, testing and updates
went on to get BluePilot 7.1 released.

### What changed

Starting with BluePilot 7.1, the project was rebuilt around three ideas:

- **Syncing every day instead of once per release.** There is now one line of development, and sunnypilot's changes
  flow into it daily. The catching up is already done when it is time for a release, so a new release starts out
  current with sunnypilot's development. Once it is out, it still stays as it is.
- **Tests on every change.** Nothing goes in, from a person or from a sync, until the same set of automated checks
  passes. The rule applies to the maintainers too.
- **BluePilot's code in its own files.** The Ford steering control became a separate library that BluePilot and
  bp-sunnypilot both use, and the rest of BluePilot's additions moved into their own folders, so most sunnypilot
  changes no longer collide with them.

The result is safety and speed.

- **Safety:** changes now arrive in small daily steps, and every step is tested before it goes in. When something
  drives worse, there are far fewer changes to look through to find the cause.
- **Speed:** a sunnypilot change now reaches BluePilot's development code in about a day, and releases can come more
  often because the catching up no longer has to be done first.

## How it works now

Where BluePilot still has to touch one of sunnypilot's files, the edit is small, marked, and kept on a list. That list
is what lets GitHub do the syncing. Every day, an automated job:

1. Checks sunnypilot for new changes.
2. Combines them with BluePilot's code.
3. Runs the full set of tests: it builds the software, runs the automated checks, installs it the way a device would,
   and replays recorded drives to compare what the software does before and after.
4. If everything passes, adds the result to BluePilot's development code with no person involved.

If sunnypilot changed a line that BluePilot also changed, the job stops and asks a maintainer to look. It lists the
exact files and what each side did, so that is usually a few minutes of work and is done the same day.

A sync never drops a BluePilot feature. If a sunnypilot change gets in the way of one, the feature is rebuilt on top of
the new code before the sync goes in.

## How current is it?

In the second half of December 2026, sunnypilot's changes were brought into BluePilot's development code on most days.

Two examples.

**The development code.** sunnypilot published its v2026.003.000 release on the morning of December 27, 2026. Those
changes were in BluePilot's development code the same day, about 13 hours later. One file needed a maintainer; the job
handled the rest.

**A release.** BluePilot 7.1.0 came out on November 29, 2026, built on sunnypilot's development code from four days
earlier. sunnypilot's own latest release that day was v2026.002.003, one of a series of small fix releases on code
from June 2026. sunnypilot released the newer code as v2026.003.000 on December 27. So BluePilot 7.1 gave Ford owners
the code behind sunnypilot 2026.003.000 four weeks before sunnypilot's release did.

| On November 29, 2026 | sunnypilot's latest release | BluePilot 7.1.0 |
|---|---|---|
| sunnypilot version in the code | 2026.002.003 | 2026.003.000, still in development |
| openpilot version | 0.11.2 | 0.11.3 |
| sunnypilot development included up to | June 2026, plus small fixes | November 25, 2026 |

## Development code is not a release

This is the part that still takes time, on purpose.

The daily syncs go into BluePilot's development branch, `bp-dev`. That branch is where work in progress lands. It is
not meant for daily driving, and it can change under you at any time.

A release, such as BluePilot 7.1, is a version of that code that people have driven and checked on real Fords before
it is offered to everyone. So a release is always a little older than the development code. What has changed is how
much older: each new release now starts from code that is current with sunnypilot's development, and in some cases it
may be ahead of sunnypilot's own latest release.

<!-- TODO: confirm the planned timing of BluePilot 8.0 before publishing, and say here which sunnypilot version it will carry. -->

To choose what to install, see [Which version should I install?](/getting-started/which-version-of-bluepilot-should-i-install/).

## If you run a custom fork

Many people built or borrowed a custom fork because BluePilot was too far behind. If that is your reason, it is worth
another look:

- New sunnypilot features and models now reach BluePilot quickly, and they arrive already tested together with the
  Ford code.
- A custom fork has to redo that work alone, every time sunnypilot changes. Forks that stop keeping up fall behind the
  same way BluePilot once did.
- BluePilot's Ford steering control and Ford features are developed and tested here first. A fork carries a copy from
  whenever it was last updated.

If your fork exists for a feature that BluePilot does not have, tell the team about it on
[Discord](https://discord.gg/z8KAQ4qrkW). It may be worth bringing in.

:::note[Just want sunnypilot on a Ford?]
There is also a plain build, bp-sunnypilot: sunnypilot with only BluePilot's steering control added, and nothing else.
It is updated every day from sunnypilot's development code, not from sunnypilot's releases, so it changes often.
Install URL: `bit.ly/bp-sp`
:::
