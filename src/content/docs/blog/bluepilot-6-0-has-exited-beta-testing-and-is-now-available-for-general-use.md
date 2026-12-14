---
title: BluePilot 6.0 has Exited Beta Testing and is Now Available for General Use
description: "REMINDER: BluePilot is based on sunnypilot master. Sunnypilot master is considred a development branch, as is bluepilot. Always use caution with…"
date: 2026-03-21T12:00:00Z
authors: ajzride
tags:
  - Releases
excerpt: "REMINDER: BluePilot is based on sunnypilot master. Sunnypilot master is considred a development branch, as is bluepilot. Always use caution with…"
lastUpdated: 2026-03-26T12:00:00Z
wp_url: https://bluepilot.dev/2026/03/21/bluepilot-6-0-has-exited-beta-testing-and-is-now-available-for-general-use/
---

REMINDER: BluePilot is based on sunnypilot master. Sunnypilot master is considred a development branch, as is bluepilot. Always use caution with developmental software, keep eyes on the road and be ready to take over control of the vehicle at all times.

**Please report any bugs that need to be address through the github issues tracker here:**

[https://github.com/BluePilotDev/bluepilot/issues](https://github.com/BluePilotDev/bluepilot/issues)

BluePilot 6.0 has now exited the beta phase of testing and is availble for general use. The branch is compatible with the Comma3X and the Comma4. It can be installed using the following URL (case sensitive):

installer.comma.ai/BluePilotDev/bp-6.0

bit.ly/bp-6

**Whats New?**

When comma introduced the Comma4, the entire user interface for both the Comma4 and the Comma3x was converted to a whole new programming language. BluePilot 6.0 is primarly a port of BluePilot 5.0, re-written in the new language, with support added for the Comma4 device. Below are some key new features:

-   Comma4 inspired animations for the Comma3x including confidence ball and steering meter
-   Connection to sunnylink dashboard for updating device settings via the internet
-   BluePilot animations for the Comma4. Space is limited but we managed to get brake status, blind spot warnings, lead vehicle information, and hybrid data flow onto the screen.
-   Modified longitudinal controls when using openpilot long. This is an attempt to create a feel more like CANFD ACC from Ford, with more coasting and a less binary feel.

For a full list of bluepilot features available in the menu, see this article:

[BluePilot Specific Parameters and Tuning](/settings-and-tuning/bluepilot-specific-parameters-and-tuning/)
