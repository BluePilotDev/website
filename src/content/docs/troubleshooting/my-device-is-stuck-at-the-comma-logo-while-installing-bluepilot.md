---
title: My Device is Stuck at the Comma Logo While Installing BluePilot
description: "Edit: as of 08.01.2025 this issue is only affect 3.1 and older releases. Starting with the new OpenDBC based version of OpenPilot, there is a bug in the…"
sidebar:
  label: Stuck at the comma logo while installing
  order: 100
lastUpdated: 2025-08-31T12:00:00Z
wp_url: https://bluepilot.dev/2025/07/13/my-device-is-stuck-at-the-comma-logo-while-installing-bluepilot/
---

Edit: as of 08.01.2025 this issue is only affect 3.1 and older releases.

Starting with the new OpenDBC based version of OpenPilot, there is a bug in the installer which can cause it to lock up during installations that include an OS update.

To install bluepilot , follow these steps (this can be perfomed inside using a phone charger, or in the vehicle):

go to menu --> software --> uninstall Open Pilot

When it reboots, select Use custom software/URL

Enter the following (case sensitive)

installer.comma.ai/BluePilotDev/bp-x.y where x.y is the version you wish to install

It will install, reboot, and ask to do an OS upgrade. Click yes.

The OS upgrade will complete, but break the install, so when it reboots, it will hang at the comma logo.

Power cycle the device and tap the screen a bunch of times to trigger a reset. This time, enter the exact same custom URL to fix the install

installer.comma.ai/BluePilotDev/bp-x.y

The second install will fix what the OS update broke, and it will boot.
