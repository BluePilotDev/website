---
title: BluePilot 6.0 is Now in Open Beta (Updated 03.05.2026)
description: "Update 03.05.2026 Please report any bugs that need to be address through the github issues tracker here: https://github.com/BluePilotDev/bluepilot/issues…"
date: 2026-02-28T12:00:00Z
authors: ajzride
tags:
  - Releases
excerpt: "Update 03.05.2026 Please report any bugs that need to be address through the github issues tracker here: https://github.com/BluePilotDev/bluepilot/issues…"
lastUpdated: 2026-03-07T12:00:00Z
wp_url: https://bluepilot.dev/2026/02/28/bluepilot-6-0-is-now-in-open-beta/
---

Update 03.05.2026

**Please report any bugs that need to be address through the github issues tracker here:**

[https://github.com/BluePilotDev/bluepilot/issues](https://github.com/BluePilotDev/bluepilot/issues)

The 6.0 beta has been synced up with sunnypilot master as of 03.04.2026. Since this included some major updates to submodules, we have decided not to push it into bp-6.0-beta, because it could cause a failed upgrade. To move over the new beta, please uninstall and use the following URL:

installer.comma.ai/BluePilotDev/bp-6.0.1-beta

or

[bit.ly/bp601beta](https://bit.ly/bp601beta)

BluePilot 6.0 has now entered the open beta phase of testing. The branch is compatible with the Comma3X and the Comma4. It can be installed using the following URL (case sensitive):

installer.comma.ai/BluePilotDev/bp-6.0-beta

**Whats New?**

When comma introduced the Comma4, the entire user interface for both the Comma4 and the Comma3x was converted to a whole new programming language. BluePilot 6.0 is primarly a port of BluePilot 5.0, re-written in the new language, with support added for the Comma4 device. Below are some key new features:

-   Comma4 inspired animations for the Comma3x including confidence ball and steering meter
-   Connection to sunnylink dashboard for updating device settings via the internet
-   BluePilot animations for the Comma4. Space is limited but we managed to get brake status, blind spot warnings, lead vehicle information, and hybrid data flow onto the screen.
-   Modified longitudinal controls when using openpilot long. This is an attempt to create a feel more like CANFD ACC from Ford, with more coasting and a less binary feel.

For a full list of bluepilot features available in the menu, see this article:

See: [BluePilot Specific Parameters and Tuning](/settings-and-tuning/bluepilot-specific-parameters-and-tuning/)
