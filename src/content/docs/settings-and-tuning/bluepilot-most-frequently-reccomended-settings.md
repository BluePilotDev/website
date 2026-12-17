---
title: BluePilot Most Frequently Recommended Settings
description: Every setting in the BluePilot 8.0 menus on the comma 3X and the comma four, with the value most drivers use.
sidebar:
  label: Most recommended settings
  order: 1
wp_url: https://bluepilot.dev/2026/03/19/bluepilot-most-frequently-reccomended-settings/
---

NOTE: This article has been update for the upcomign bp-8.0 release, not all settings may be visible prior to that release.


Frequently, the question arises about which settings are the "best" to use. "Best" is going to depend on a lot of factors, primarily the driver's preferences for driving. However, below is a compiled list of the most recommended settings.

The lists cover every setting in the menus of **BluePilot 8.0** on both devices:

- **C3X**: the comma 3X. Settings are in the side menu of the Settings screen.
- **C4**: the comma four. Settings are on the big buttons you swipe through.

A ✓ means the device has the setting; a dash means it doesn't. Some settings only show up when another one is on, or only on some vehicles. Buttons that do something once (reboot, clear a cache, select a model, report firmware) aren't settings, so they aren't listed.

## Toggles

C3X: **Toggles**. C4: **driving** (the last three are under **device**).

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Enable sunnypilot | On | ✓ | ✓ |
| Driving Personality (Texas, YOLO, Aggressive, Standard, Relaxed) | Standard | ✓ | ✓ |
| Initial Max Speed (with openpilot longitudinal control only) | 25 mph (40 km/h) | ✓ | ✓ |
| Disengage on Accelerator Pedal | Off | ✓ | — |
| Enable Lane Departure Warnings | Off | ✓ | ✓ |
| Always-On Driver Monitoring | Off | ✓ | ✓ |
| Record and Upload Driver Camera | Off | ✓ | ✓ |
| Record and Upload Microphone Audio | Off | ✓ | ✓ |
| Use Metric System | Off | ✓ | ✓ |

## Device

C3X: **Device**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Max Time Offroad | 30h | ✓ | — |
| Wake Up Behavior | Default | ✓ | — |

## sunnylink

C3X: **sunnylink**. C4: **sunnylink**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Enable sunnylink | On | ✓ | ✓ |
| Enable sunnylink uploader | Off | ✓ | ✓ |

## Software

C3X: **Software**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Automatic updates | On | ✓ | — |

## Models

C3X: **Models**. C4: **models**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Model (curvature as primary variable)| WD40 or Notre Dame | ✓ | ✓ |
| Model (Angle as primary variable) | SCM | ✓ | ✓ |
| Model (Using eGPU)| Mountain Dew v3 | ✓ | ✓ |
| Blendful (Alpha) | On | ✓ | ✓ |
| Adjust Camera Offset | Only adjust if the vehicle consistently hugs one lane line | ✓ | ✓ |
| Live Learning Steer Delay | On | ✓ | — |
| Adjust Software Delay (when Live Learning Steer Delay is off) | 0.20 s | ✓ | — |
| Use Lane Turn Desires | Off | ✓ | — |
| Adjust Lane Turn Speed | 19 mph | ✓ | — |

## Steering

C3X: **Steering**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Modular Assistive Driving System (MADS) | On | ✓ | — |
| Pause Lateral Control with Blinker | Off | ✓ | — |
| Minimum Speed to Pause Lateral Control | 20 mph | ✓ | — |
| Post-Blinker Delay | 0 s | ✓ | — |
| Enforce Torque Lateral Control | Off | ✓ | — |
| Neural Network Lateral Control (NNLC) | Off | ✓ | — |

### Customize MADS

C3X: **Steering → Customize MADS**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Toggle with Main Cruise | On | ✓ | — |
| Unified Engagement Mode (UEM) | On | ✓ | — |
| Steering Mode on Brake Pedal | Remain Active | ✓ | — |

### Customize Lane Change

C3X: **Steering → Customize Lane Change**. C4: **bluepilot → lat. tuning**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Auto Lane Change by Blinker | 0.5s | ✓ | ✓ |
| Auto Lane Change: Delay with Blind Spot | On | ✓ | ✓ |
| Block Lane Change: Road Edge Detection | On | ✓ | ✓ |

### Customize Torque Params

C3X: **Steering → Customize Torque Params** (with Enforce Torque Lateral Control on).

Not applicable to Ford vehicles

## Cruise

C3X: **Cruise**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Intelligent Cruise Button Management (ICBM) (Alpha) | Off | ✓ | — |
| Smart Cruise Control - Vision | Off | ✓ | — |
| Smart Cruise Control - Map | Off | ✓ | — |
| Custom ACC Speed Increments | Off | ✓ | — |
| Short Press Increment | 1 | ✓ | — |
| Long Press Increment | 5 | ✓ | — |

### Speed Limit

C3X: **Cruise → Speed Limit**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Speed Limit | Info | ✓ | — |
| Speed Limit Source | Car First | ✓ | — |
| Speed Limit Offset | None | ✓ | — |
| Offset value | 0 | ✓ | — |

## Visuals

C3X: **Visuals**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Show Blind Spot Warnings | Off | ✓ | — |
| Steering Arc | Off | ✓ | — |
| Enable Tesla Rainbow Mode | Off | ✓ | ✓ |
| Enable Standstill Timer | Off | ✓ | — |
| Display Road Name | Off | ✓ | — |
| Green Traffic Light Alert (Beta) | On | ✓ | — |
| Lead Departure Alert (Beta) | Off | ✓ | — |
| Speedometer: Always Display True Speed | Off | ✓ | — |
| Speedometer: Hide from Onroad Screen | Off | ✓ | — |
| Display Turn Signals | Off | ✓ | — |
| Real-time Acceleration Bar | Off | ✓ | — |
| Display Metrics Below Chevron | All | ✓ | — |
| Developer UI | Off | ✓ | — |

On the C4, Rainbow Mode is under **bluepilot → visuals**.

## Display

C3X: **Display**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Onroad Brightness | Auto (Default) | ✓ | — |
| Onroad Brightness Delay | 15 s | ✓ | — |
| Interactivity Timeout | Default | ✓ | — |
| Screen Saver | On | ✓ | — |
| Screen Saver Duration | 5 m | ✓ | — |

## Companion

C3X: **Companion**.

Coming soon!!

On the C4, **bluepilot → companion** opens the pairing screen.

## Developer

C3X: **Developer**. C4: **developer**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Enable ADB | Off | ✓ | ✓ |
| Enable SSH | On | ✓ | ✓ |
| Joystick Debug Mode | Off | ✓ | ✓ |
| Longitudinal Maneuver Mode | Off | ✓ | ✓ |
| Lateral Maneuver Mode | Off | ✓ | ✓ |
| sunnypilot Longitudinal Control (Alpha) | Off | ✓ | ✓ |
| UI Debug Mode | Off | ✓ | ✓ |
| Navigation (alpha) | Off | — | ✓ |
| Show Advanced Controls | Off | ✓ | — |
| GitHub Runner Service | Off | ✓ | — |
| copyparty Service | Off | ✓ | — |
| Quickboot Mode | Off | ✓ | — |

## BluePilot

C3X: **BluePilot**, in collapsible sections. C4: **bluepilot**, in sub-menus. The C4's names for the sub-menus are given under each heading.

### System

C4: on the **bluepilot** screen itself.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Preferred WiFi Network | None | ✓ | ✓ |
| UI Debug Logging | Off | ✓ | — |
| Connect Backend | Comma Connect | ✓ | ✓ |
| Primary Control Variable | Angle | ✓ | ✓ |

On the C3X, Primary Control Variable is under Lateral Tuning.

### Vehicle

C4: **bluepilot → vehicle**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Use Pinion Yaw Sensor | Off | ✓ | ✓ | (Only adjust this settings if advised to by a bluepilot developer)
| Use Car GPS | On | ✓ | ✓ |
| Match Dash Brightness | On | ✓ | ✓ |
| DC Charge Screen | Off | ✓ | ✓ |
| 12V Battery Limit | 11.8 V | ✓ | ✓ |

### BlueCruise Emulation

C4: **bluepilot → bluecruise**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Show BlueCruise UI on Cluster | Off | ✓ | ✓ |
| Show Lane Changes on Cluster | Off | ✓ | ✓ |
| Hold Blinker Through Lane Change | Off | ✓ | ✓ |
| Change Lanes After One Tap | Off | ✓ | ✓ |

### Audio

C4: **bluepilot → audio**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Use Custom Engage/Disengage Sounds | Off | ✓ | ✓ |
| Engage/Disengage Sound | Comma 4 | ✓ | ✓ |

### Driving View

C4: **bluepilot → visuals**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Minimal Driving View | Off | ✓ | ✓ |
| Scene | Plain | ✓ | — |
| Scenery | Off | ✓ | — |
| Sky | Auto | ✓ | — |
| Road Motion | On | ✓ | — |
| Dashed Lane Lines | Off | ✓ | — |
| Lead Vehicle | On | ✓ | — |
| Grass Beside the Road | Off | ✓ | — |
| Roads From the Map | Off | ✓ | — |

### Visuals

C4: **bluepilot → visuals**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Lower Right Display | Lead Speed | — | ✓ |
| Hide Onroad Fade | Off | — | ✓ |
| Hide Onroad Border | Off | ✓ | ✓ |
| Disable Lane Line Status Color | Off | ✓ | — |
| Park Sensors | Off | ✓ | — |
| Theme | Off | ✓ | ✓ |
| Auto Seasonal Theme | Off | ✓ | ✓ |
| Model Path Color | Stock | ✓ | ✓ |
| Rainbow Lane Lines | Off | ✓ | ✓ |
| Show Blindspot Overlay | On | ✓ | ✓ |
| Lane Change Animation | Off | ✓ | — |
| Show Brake Status | Off | ✓ | ✓ |
| Show Confidence Ball | On | ✓ | ✓ |
| Show MADS Beam | On | ✓ | ✓ |
| Show Battery Temp | Off | ✓ | ✓ |
| Animate Steering Wheel | On | ✓ | ✓ |
| Show Hand While You Steer | Off | ✓ | ✓ |
| Wheel Icon Style | C3X: Comma 3x. C4: Comma 4 | ✓ | ✓ |
| DM Icon Style | C3X: Comma 3x. C4: Comma 4 | ✓ | ✓ |
| Show Radar Lead Overlay (Ford ACC) | On | ✓ | — |
| Radar Overlay Size | Medium | ✓ | — |
| Radar Overlay Style | Boxes | ✓ | — |
| Show Hybrid/EV Battery Status | Off | ✓ | — |
| Show Hybrid/EV Power Flow | Off | ✓ | ✓ |
| Hybrid/EV Gauge Size | Small | ✓ | — |
| Hybrid Gauge Style | Flat | ✓ | — |
| Hybrid/EV Power Flow Style | Flat | — | ✓ |
| External GPU Badge | Always | — | ✓ |
| External GPU Badge Style | Badge | — | ✓ |
| External GPU Heat Bar | Off | — | ✓ |

### Longitudinal Tuning

C4: **bluepilot → long. tuning**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Bypass BP Longitudinal Control | Off | ✓ | ✓ |
| Disable Downhill Compensation | On | ✓ | ✓ |

### Lateral Tuning

C4: **bluepilot → lat. tuning**.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Database Tuning (Alpha) | On | ✓ | ✓ |
| Disable BP Lateral Control | Off | ✓ | ✓ |
| Disable Lane Change Under Speed | Off | ✓ | ✓ |
| Minimum Speed to Pause Lane Change | 20 mph | ✓ | ✓ |
| Show Lateral Control Mode | Off | ✓ | ✓ |
| Show Steering at Limit | Off | ✓ | ✓ |

The C4 calls Disable Lane Change Under Speed "Disable Auto Lane Change Under Speed".

#### Angle Tuning

Used when Primary Control Variable is Angle.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Low Speed Adjustment Factor | 1.0 | ✓ | ✓ |
| High Speed Adjustment Factor | 1.0 | ✓ | ✓ |
| High Speed Low Curve Adjustment Factor | 1.0 | ✓ | ✓ |
| Lane Change Factor High | 1.0 | ✓ | ✓ |
| Enable Lane Positioning | Off | ✓ | ✓ | (being replcaed by blendful)
| Enable Lanefull Mode | Off | ✓ | ✓ | (being replcaed by blendful)
| In-Lane Offset | 0.0 | ✓ | ✓ | (being repalced by camera offset)
| Lane Centering Strength | 0.25 | ✓ | ✓ | (being replcaed by blendful)

#### Curvature Tuning

Used when Primary Control Variable is Curvature.

| Setting | Value | C3X | C4 |
|---|---|:-:|:-:|
| Enable Human Turn Detection | On | ✓ | ✓ |
| Lane Change Factor High | 0.85 | ✓ | ✓ |
| Enable Lane Positioning | Off | ✓ | ✓ | (being replcaed by blendful)
| In-Lane Offset | 0.0 | ✓ | ✓ | (being repalced by camera offset)
| Enable Lanefull Mode | Off | ✓ | ✓ | (being replcaed by blendful)
| Use Custom Tuning Profile | Off | ✓ | ✓ | 
| Predicted Curvature Blend Ratio High | 0.4 | ✓ | ✓ |
| Predicted Curvature Blend Ratio Low | 0.4 | ✓ | ✓ |
| Centering PID Gain | 1.0 | ✓ | ✓ |

