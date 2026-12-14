---
title: I installed BluePilot but when I crank my vehicle nothing happens or I get a canbus error and alerts on my dash
description: If you crank your vehicle and the Comma does not go “on-road” meaning you start seeing an image from the forward-facing camera, this means that the Comma is…
sidebar:
  label: Nothing happens when I start my vehicle, or CAN errors
  order: 105
lastUpdated: 2025-08-15T12:00:00Z
wp_url: https://bluepilot.dev/2025/08/15/i-installed-bluepilot-but-when-i-crank-my-vehicle-nothing-happens-or-i-get-a-canbus-error-and-alerts-on-my-dash/
---

If you crank your vehicle and the Comma does not go “on-road” meaning you start seeing an image from the forward-facing camera, this means that the Comma is not detecting the ignition signal.  This is usually an issue with the USB-C cable.  Comma uses a USB-C cable for data transfer, but it does not actually use the USB protocol.  Much like devices that transmit HDMI over an ethernet cable, the wires are just being borrowed.  The cables that Comma ships are rated as USB-C 3.2 Gen2 (2×2 high speed).  If you have purchased your own USB-C cable, ensure that it meets these requirements.  If you are using the cables that came with your Comma, here are some troubleshooting steps to take.

Most users who have issues with this are CANFD users.  This is because the Ford CANFD IPMA is too large to fit on the windshield like the older CAN units, so a long USB cable is required.  Comma usually ships a long USB-C cable, a coupler, and a short USB-C cable

Start by taking the comma off the windshield and connecting it directly to the harness box with the short USB cable provided by Comma

-   Mach E and Escape in trunk
-   F150 / Lightning / Expedition in the drivers footwell
-   Ranger behind the instrument cluster

If the issue persists, then the issue is likely a bad harness or the harness is installed into the wrong plug of the IPMA.  Please see the Q4 harness installation video to ensure you are in the correct port.  If you are in the correct port, then you will need to get a new harness and harness box (if your device is new, this will be under warranty).

See: [CANFD Installation Video Links](/getting-started/canfd-installation-video-links/)

If the device goes on-road with no errors (except for Lightning, which will have some errors on startup that will clear after about 30 seconds), then add cables/couplers/docks one item at a time until the errors return.  The last component added will be the part to be replaced.
