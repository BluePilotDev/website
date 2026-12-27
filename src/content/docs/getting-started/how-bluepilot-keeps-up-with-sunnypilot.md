---
title: How BluePilot keeps up with sunnypilot
description: BluePilot now takes in sunnypilot's changes every day, automatically. Here is how that works, what still takes time, and what it means if you run a custom fork.
sidebar:
  label: Keeping up with sunnypilot
  order: 9
---

BluePilot used to run a long way behind sunnypilot. That is no longer true. BluePilot's development code now picks up
sunnypilot's changes within about a day, automatically. If you moved to a custom fork to get newer sunnypilot features
on your Ford, this page explains why you may not need it anymore.

## Where BluePilot's code comes from

Three projects build on each other:

1. **openpilot** is comma's software. It has the driving models and the core of the system.
2. **sunnypilot** starts from openpilot and adds its own features, such as MADS, the Model Selector and speed limit
   tools.
3. **BluePilot** starts from sunnypilot and adds what Ford vehicles need: BluePilot's own steering control, the Ford
   speed control extras, the BluePilot screens and more.

So when comma or sunnypilot ships something new, it has to travel down that chain before it reaches BluePilot. "Syncing"
is the name for bringing those changes in.

## What used to make it slow

In older versions, BluePilot's Ford changes were written directly into sunnypilot's files. Every time sunnypilot
changed one of those files, a person had to sort out the two sets of edits by hand, line by line. With thousands of
upstream changes a year, that work piled up, and BluePilot fell behind.

## How it works now

Two things changed.

**BluePilot's code lives in its own files.** The Ford steering control is a separate library, and the rest of
BluePilot's additions sit in their own folders. Where BluePilot has to touch one of sunnypilot's files, the edit is
small, marked, and kept on a list. Most sunnypilot changes no longer collide with BluePilot's.

**A robot does the syncing.** Every day, an automated job:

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

One example: sunnypilot published its v2026.003.000 release on the morning of December 27, 2026. Those changes were in
BluePilot's development code the same day, about 13 hours later. One file needed a maintainer; the job handled the
rest.

## Development code is not a release

This is the part that still takes time, on purpose.

The daily syncs go into BluePilot's development branch, `bp-dev`. That branch is where work in progress lands. It is
not meant for daily driving, and it can change under you at any time.

A release, such as BluePilot 7.1, is a version of that code that people have driven and checked on real Fords before
it is offered to everyone. So a release is always a little older than the development code. What has changed is how
much older: each new release now starts from code that is days behind sunnypilot.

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
There is also a plain build: sunnypilot with only BluePilot's steering control added, and nothing else. It follows
sunnypilot the same way. Install URL: `bit.ly/bp-sp`
:::
