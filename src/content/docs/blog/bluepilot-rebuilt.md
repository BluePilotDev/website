---
title: "BluePilot Rebuilt: Current, Tested, Built for Your Ford"
description: BluePilot changed how it is built, tested and released, so that falling behind openpilot and sunnypilot is no longer part of the process. Here is what changed and why it matters for your Ford.
date: 2026-12-27T12:00:00Z
authors: nitrobass24
tags:
  - News
excerpt: Between BluePilot 7.0 and 7.1 we rebuilt how BluePilot is developed, tested and released. BluePilot now takes in sunnypilot's development every day, every change passes the same automated checks, and the Ford code lives in its own place. Here is what changed and what it means for your Ford.
---

BluePilot is openpilot for Ford vehicles. It builds on comma's openpilot and on sunnypilot, and adds what a Ford needs:
its own steering control, Ford speed control features, and a driving screen designed around them.

Between BluePilot 7.0 and 7.1 we rebuilt how BluePilot is developed, tested and released. Three things came out of that work:

- **Current.** BluePilot takes in sunnypilot's development every day, including the openpilot improvements sunnypilot
  has already brought in. New features no longer sit for months waiting for us to catch up.
- **Tested.** Every change, ours or upstream's, has to pass the same set of automated checks before it goes in, which
  helps catch problems before they reach you.
- **Built for your Ford.** The Ford code now lives in its own place. New upstream work comes in without disturbing the
  Ford features you use, and our time goes into improving them.

BluePilot used to run a long way behind the projects it builds on. This page explains why that happened, what we
changed so that it does not have to happen again, and what it means if you left for a custom fork.

## BluePilot 7.1: the first result

BluePilot 7.1 was the first release built the new way.

| Date | What happened |
|---|---|
| June 9, 2026 | The code behind sunnypilot's 2026.002 releases dates from here. Its releases through November are small fixes on it. |
| November 25, 2026 | The sunnypilot development code that BluePilot 7.1.0 is built on. |
| November 29, 2026 | BluePilot 7.1.0 is released. sunnypilot's newest release that day is 2026.002.003. |
| December 27, 2026 | sunnypilot releases 2026.003.000. BluePilot's development code has it the same day. |

So 7.1.0 shipped on sunnypilot development code that was four days old, 28 days before sunnypilot's own next major
release. It did not contain everything in 2026.003.000: sunnypilot kept working for another month. But it already carried
much of that newer work, including openpilot 0.11.3, support for large models on an external GPU, and Blendful.

This is not a race with sunnypilot. BluePilot depends on their work and on comma's, and their release schedule is
theirs to set. The point is narrower: catching up with upstream used to take us weeks before every release, and 7.1
needed no separate catch-up at all, because the daily syncs had already done it.

## Why we needed to change

From bp-1.0 through bp-7.0, BluePilot's Ford changes were written directly into openpilot's and sunnypilot's own
files. That is the quick way to add a feature, and it is expensive later. When upstream changed the same parts
of those files, a person often had to work out by hand how the two sets of edits fit together.

We did that work once per release, all at once. With thousands of upstream changes a year, it took weeks, and comma
and sunnypilot kept moving the whole time. By the time a merge was finished, we were already several weeks behind
again. Each release was also a big jump, with months of upstream changes and months of our own arriving together,
which made it hard to tell which change caused a problem.

People who wanted newer code did not wait. They built custom forks, or borrowed someone else's, and those forks kept
many Fords on current code when the official releases could not.

The low point came after BluePilot 7.0. comma started shipping devices with a newer AGNOS, the operating system the
device runs, and 7.0 could not install on them. New owners had no way to get started. Our stopgap was bp-sunnypilot,
which is sunnypilot with BluePilot's steering control built in. It gave new owners something they could install right
away while we did the rebuilding described below.

## Rebuilding the architecture

Running the old merge more often, or having a script run it, would not have fixed this. The merges were hard because
of where our code lived. So that is what we changed first.

| | Before (bp-1.0 to bp-7.0) | Now (7.1 and newer) |
|---|---|---|
| Ford steering control | Written into upstream's car code | A separate library with its own tests, used by BluePilot and bp-sunnypilot |
| Other BluePilot features | Mixed into upstream files | In BluePilot's own folders |
| Edits to upstream files | Many, and not tracked | Small, marked, and each one on a list with its reason |
| Taking in upstream changes | Once per release, by hand, over weeks | Every day, by an automated job |
| When code collides | Found during the big merge | Reported the same day, with the files named |

Where BluePilot still has to touch an upstream file, the edit is kept small and recorded on a list. It covers about a hundred files today. An automated check refuses any change that edits an upstream file without adding it to that
list, so the Ford code cannot drift back into upstream's files unnoticed.

That list is what makes automation possible. Every day a job checks sunnypilot for new changes, which include the openpilot work sunnypilot has taken in, combines them with
BluePilot's code, runs the checks, and adds the result to BluePilot's development code if they pass. When sunnypilot
changes a line that BluePilot also changed, the job stops and tells a maintainer exactly which files collided. It is a
day's worth of upstream changes and not six months' worth, so it is usually sorted out the same day. Keeping BluePilot's features working is part of the job: a sync that would break one waits until
the feature has been rebuilt on the new code.

Small daily steps are also easier to live with. When something starts behaving differently, there is a day of changes
to look through. And the weeks we used to spend merging now go into the Ford work itself.

## Testing every change

Every change proposed for BluePilot's development code has to pass a set of required automated checks before it can
go in, whether it comes from a contributor, a maintainer or the daily sync. Together they answer a few plain questions.
Does the software still compile? Does it still install on a device the way it should? Do its individual pieces still do
their jobs? Do the parts that have to work together, such as the car code and the panda firmware, come from versions we
have reviewed?

The most telling check is recorded-drive replay. Logs from real drives, Ford drives among them, are fed back through
the driving software, and what it decides is compared with what the current code decides on the same drive. If the
answers differ, the change is held until a maintainer has traced why and accepted it. That is how a change that quietly
alters behavior gets noticed before it reaches anyone's car.

Compiling only shows that the software can be built. Replay shows whether its behavior changed. Neither one tells us
how it feels on the road, so automated checks are the floor and not the whole of testing. Changes to steering behavior
are also driven on a real Ford. The Ford steering library has its own set of checks as well, including tests of the
safety code that limits what the device is allowed to send to the car.

## From development to release

Taking in upstream every day does not mean shipping it to you every day. There are three stages:

1. **Upstream development.** comma and sunnypilot publish their work.
2. **BluePilot development.** The daily sync and our own changes land here once the checks pass. This is where work
   in progress lives. It is not meant for daily driving.
3. **Release.** A maintainer reviews the exact development code against the previous release, the checks must pass on
   that exact code, and it has been driven on real Fords. Then it gets a version number, such as BluePilot 7.1.

A release stays as it is once it is out. It only gets specific fixes, and a fix to steering or safety is driven
before it ships. Newer upstream code comes with the next release.

The goal is not to release as fast as possible. It is to remove the waiting that had nothing to do with quality. The
new process lets each release start from a recent snapshot of sunnypilot's development, so the time before a release
goes into testing.

To choose what to install, see [Which version should I install?](/getting-started/which-version-of-bluepilot-should-i-install/).

## Bringing the community together

Custom forks filled a real gap. When our releases could not keep up, forks kept Ford owners on current code, and a lot
of good ideas were tried there first.

If you moved to a custom fork mainly to stay current with upstream development, that reason has largely been
addressed. BluePilot's development code now takes in sunnypilot's work daily, tested together with the Ford steering
and features, and each stable release starts from a recent snapshot of it. Releases still come when they are ready,
not every day. It is worth another look.

If you maintain a fork because you built something better, we would like to see it. A change that lands in BluePilot
is tested with every sync and reaches the wider BluePilot community, and you no longer have to re-fit it each time upstream moves.
Where it makes sense, bring it here.

BluePilot exists because of openpilot and sunnypilot, and keeping current with them is only the foundation. What we
want BluePilot to be known for is how it drives a Ford.

Come join the [BluePilot Discord](https://discord.gg/z8KAQ4qrkW) to talk through problems, share ideas, or just see
what the team is working on.
