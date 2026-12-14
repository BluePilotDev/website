---
title: An Update on Branch Naming
description: In May of 2025, we moved away from a “stable” and “dev” branch naming scheme in favor of a number system (e.g 2.1, 3.0, etc.). The driver behind this was…
date: 2026-11-29T12:00:00Z
authors: ajzride
tags:
  - News
excerpt: In May of 2025, we moved away from a “stable” and “dev” branch naming scheme in favor of a number system (e.g 2.1, 3.0, etc.). The driver behind this was…
lastUpdated: 2026-11-29T12:00:00Z
wp_url: https://bluepilot.dev/2026/11/29/an-update-on-branch-naming/
---

In May of 2025, we moved away from a "stable" and "dev" branch naming scheme in favor of a number system (e.g 2.1, 3.0, etc.). The driver behind this was that our core user group valued stability over enhancements and wanted to ensure they updated only when they were ready. As our customer base has grown, a large portion now wants to stay up to date with minimal effort. We are introducing a new branch naming system that should accommodate both user groups. Here is how it will work:

bp-dev: This is our development branch. It is not recommended for driving, as we frequently break this branch. This branch exists for those who want to submit pull requests to update code in BluePilot.

bp-sunnypilot: This is our branch that is stock sunnypilot with only bluepilot lateral applied to it. This branch is ideal for those who like sunnypilot's UI but want our lateral enhancements for their Ford. This branch updates with sunnypilot automatically nightly, unless there are major changes detected in sunnypilot that would break BluePilot Lateral. This branch can be installed with the url: *bit.ly/bp-*sp

bp-current: This branch will always contain our most recent numbered release and will always update automatically. If you want to stay current and get automatic updates, this is the branch to install. This branch can be installed with the url: *bit.ly/bp-current*

bp-x.y: These are our numbered releases. The highest release number always matches bp-current. The difference is that if you are on a numbered release, you will never get an automatic update (other than minor bug fixes). These branches are considered extremely stable for driving. These branches can be installed with the url: *installer.comma.ai/BluePilotDev/bp-x.y*
