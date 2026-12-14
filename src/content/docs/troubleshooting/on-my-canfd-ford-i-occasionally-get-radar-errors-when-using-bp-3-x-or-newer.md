---
title: On my CANFD Ford I Occasionally Get Radar Errors when using bp-3.x or 4.x
description: "TLDR: This is a known bug with no known solution. The issue should resolve itself and clear in less than 10 seconds. If you are in a situation where you…"
sidebar:
  label: Radar errors on CAN FD Fords (bp-3.x and 4.x)
  order: 103
lastUpdated: 2025-10-30T12:00:00Z
wp_url: https://bluepilot.dev/2025/08/09/on-my-canfd-ford-i-occasionally-get-radar-errors-when-using-bp-3-x-or-newer/
---

**TLDR:**

This is a known bug with no known solution. The issue should resolve itself and clear in less than 10 seconds. If you are in a situation where you have to restart the vehicle to restore ACC, that is typically an issue with the physical radar module in the car. A poll of users determined they would rather live with the errors than give up access to the radar data.

**Why This Happens:**

On stock openpilot, when using openpilot longitudinal control (required for experimental mode), the system operates with "vision only adaptive cruise control (VOACC)". This means no radar data is considered, and only the camera is used to detect the lead vehicle in front of you. Many Teslas operate this way, but most drivers still prefer the backup of a reliable radar device. For BluePilot we have been able to figure out how to parse the raw radar data with about 98% accuracy. However, a small percentage of the time, the radar sends data we don't know how to interpret. In testing, none of this data has been related to a lead vehicle, and we think it is caused by the detection of objects on the side of the road, but this is unconfirmed.

**Why did this not happen in bp-2.x and older?**

bp-2.x and older used a pseudo radar. It didn’t actually parse raw radar data, it just pulled the “lead distance” ford calculated off the canbus. The downside is ford sometimes picked the wrong lead, especially in curves. BP3.x and newer parse raw radar data.
