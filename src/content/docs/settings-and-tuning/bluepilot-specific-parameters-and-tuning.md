---
title: BluePilot Specific Parameters and Tuning
description: What each setting in the BluePilot menu does in BluePilot 8.0, on the comma 3X and the comma four, with its range and default.
sidebar:
  label: Parameters and tuning
  order: 2
wp_url: https://bluepilot.dev/2026/02/28/bluepilot-specific-parameters-and-tuning/
---

This page explains the settings in the **BluePilot** menu of **BluePilot 8.0**. For the value most drivers use for each one, see [BluePilot Most Frequently Recommended Settings](/settings-and-tuning/bluepilot-most-frequently-reccomended-settings/).

Where to find them:

- **C3X** (comma 3X): **Settings → BluePilot**. The settings are grouped in sections that open when you tap them.
- **C4** (comma four): **bluepilot** on the settings screen. Each group is its own button: vehicle, bluecruise, audio, visuals, lat. tuning, long. tuning and jetlink.

A setting marked "C3X Only" or "C4 Only" is on that device only. Some settings only work on some vehicles: on the C3X, the description then starts with "Not supported on this vehicle."

## System Settings

Preferred WiFi Network (C3X or C4): Tells the device to always connect to your home Wi-Fi when available (saves your phone hotspot data). Pick it from the list of saved networks.

Connect Backend (C3X or C4): Choose where the device sends routes, location data and telemetry. A reboot is required for the change to take effect. You can switch back at any time.

- Comma Connect: the stock comma servers (connect.comma.ai). Default.
- Konik Stable: send to Konik (stable.konik.ai). The dongle ID switches automatically. On first switch to the Konik portal, you will get a prompt to scan the QR code on the right side of the home screen to begin pairing.
- Offline Mode: nothing is uploaded.

Restore Cached Dongle ID (C3X or C4): Only use this if a bluepilot dev instructs you to. It's only available when switching backends left the device unregistered and an earlier ID is cached on the device.

Clear Crashed Model (C3X or C4): Can be used to remove a corrupted model. If you see messages on the screen about modeld not communicating ("Communication Issue"), use this button. The device reboots.

UI Debug Logging (C3X Only): Logs the screen's state changes, for diagnosing display problems. Only turn on if a bluepilot developer asks you to. Default: off.

Reset Menu Layout (C3X Only): Can be used to fix a corrupted menu (overlapping items) without having to reboot. It closes all the sections.

Companion and Remote Support (C4): Buttons that open the BluePilot Companion app pairing screen and a remote support session. On the C3X these have their own entries in the Settings side menu.

## Vehicle Settings

Use Pinion Yaw Sensor (C3X or C4): Only turn on this toggle if a bluepilot developer asks you to or you have confirmed that you have a faulty yaw sensor (in the restraints control module) on your vehicle. Symptoms include "Turn Exceeds Steering Limit" warnings, weak curve tracking and "Service AdvanceTrac". Change it with the car off: it applies at the next start. Not available on the Edge. Default: off.

Use Car GPS (C3X or C4, CAN FD Vehicles Only): Use the car's built-in GPS when the device has no GPS fix or only a weak one, for example behind a windshield film that blocks GPS. Default: on.

Match Dash Brightness (C3X or C4): At night the screen follows the dash lights and the dimmer wheel. By day it uses its own light sensor. Default: on.

DC Charge Screen (C3X or C4, F-150 Lightning Only): While the truck DC fast-charges in Park, show the charge power, state of charge, cell spread and pack temperatures. Default: Off.

- CAN: the screen above.
- CAN + OBD: also shows the charge-port pin temperatures, the station's limits and what is limiting the power. It needs the optional comma power cable, and BluePilot goes offroad for the charge while it reads the truck's charge module.

12V Battery Limit (C3X or C4): Sets the 12V battery voltage at which the device pauses charging, to protect your car battery. Range 11.0 - 14.0 V. Default is 11.8 V — perfect for almost everyone. Only change if your vehicle has a weak battery.

Report Firmware Status (C3X or C4, Fords Only): Sends your car's steering module part numbers, the other modules' software numbers, the fingerprint, the first 12 characters of the VIN and the device's dongle ID to the BluePilot developers, so they can check them against BluePilot's firmware tuning tables. The car must have been turned on since the device started.

## BlueCruise Emulation

These settings are under **BlueCruise Emulation** on the C3X and **bluecruise** on the C4.

Show BlueCruise UI on Cluster (C3X or C4): If you have a CANFD vehicle with a digital dash, it can probably display the BlueCruise "hands-free" icons on the dash. Even some vehicles not available with BlueCruise have this feature in the instrument cluster, such as the 2024-2025 Ford Ranger. If you do not have a digital dash capable of displaying these icons, turning on this toggle may cause odd behavior. Default: off.

Show Lane Changes on Cluster (C3X or C4, CAN FD Vehicles Only): Shows the BlueCruise lane-change arrows and animation on the cluster while BluePilot steers. Needs Show BlueCruise UI on Cluster. Applies the next time the car starts. Default: on.

Hold Blinker Through Lane Change (C3X or C4, 2025-2026 F-150): One tap of the turn signal keeps the blinker on through the whole lane change, the way BlueCruise does, instead of 3 flashes. Brake, signal the other way or steer against it to cancel. Default: off.

Change Lanes After One Tap (C3X or C4): One tap of the turn signal is the go-ahead to change lanes, with no nudge. If the blind spot on that side is occupied, it waits up to 30 seconds and changes lanes a second after it clears. Brake, signal the other way or steer against it to cancel. Needs Hold Blinker Through Lane Change. Default: off.

:::caution[Check your mirror]
With Change Lanes After One Tap, only the blind spot monitor decides that the lane is clear.
:::

## Audio Settings

Use Custom Engage / Disengage Sounds (C3X or C4): Change the default sounds the system makes. A reboot is needed for the change to take effect. Default: off.

Engage/Disengage Sound (C3X or C4): Choose among the Comma 4, Comma 3x, or Tesla themes. More sounds possible in the future. Default: Comma 4.

## Driving View Settings

These settings are under **Driving View** on the C3X. Minimal Driving View is also on the C4, under **visuals**.

Minimal Driving View (C3X or C4): Hide the onroad camera and show a black screen. The high contrast makes it easier to see UI elements. Default: off.

Scene (C3X Only): How the Minimal Driving View draws the road. Plain draws the lane lines and path. Rendered draws a road with distance fog, seen from behind your vehicle, with the lead vehicle as a car. Default: Plain. The settings below change the Rendered scene:

- Scenery: draw grass, hills, trees and a sky that follows the time of day. It takes more drawing each frame than the road alone. Default: off.
- Sky: with Scenery on, Auto follows the sun where you are: day, dusk, then night with stars and headlights. You can also fix it to Day, Dusk or Night. Default: Auto.
- Road Motion: pavement seams and roadside posts pass at your speed. Default: on.
- Dashed Lane Lines: draw lines with another lane beyond them as moving dashes. The model doesn't report the paint, so this is a guess from the road's width. Default: off.
- Lead Vehicle: draw the lead as a car on a blue (radar) or yellow (vision) pad. The radar overlay shows as a tag beside it. Default: on.
- Grass Beside the Road: draw grass and a gravel shoulder beside the road, in place of the dark ground. Scenery always has them. Default: off.
- Roads From the Map: draw the side streets, crossings and ramps ahead from the offline maps (OSM). Needs a GPS fix and downloaded maps for where you are. Default: off.

## Display and Visual Settings (Some features are Device and/or Vehicle Specific)

These settings are under **Visuals** on the C3X and **visuals** on the C4.

Theme (C3X or C4): Choose a look for the driving screen. Default: Off.

- 8-Bit Racer: relive your favorite 90s racing game by converting your comma UI into a replay.
- Seasonal theme packs: recolor the road and the wheel icon.
- Dashboard (C4 Only).

Auto Seasonal Theme (C3X or C4): During a holiday week, switch to that seasonal theme pack automatically. Outside holiday weeks the Theme selection applies. Default: off.

Model Path Color (C3X or C4): Choose a BluePilot 6.0 path color preset or make your own color. Rainbow Mode and an active theme pack take priority over a custom color. Default: Stock.

Rainbow Mode (C4 Only): Draws the path in rainbow colors. On the C3X this is "Enable Tesla Rainbow Mode" in the sunnypilot Visuals menu. Default: off.

Rainbow Lane Lines (C3X or C4): The inner lane lines become rainbow colored when longitudinal control is active. Default: off.

Disable Lane Line Status Color (C3X Only): Keeps the lane lines grey instead of turning green when engaged. Default: off.

Animate Steering Wheel (C3X or C4): When toggled on, the steering wheel icon on the screen will rotate to approximate position of the vehicles steering wheel. Default: on.

Show Hand While You Steer (C3X or C4): Draws a hand on the steering wheel icon while you turn the wheel yourself. Hands only resting on the wheel don't show it. Default: off.

Wheel Icon Style and DM Icon Style (C3X or C4): Choose the Comma 4 or Comma 3x style for the steering wheel icon and the driver monitoring icon. Default: the style of your device.

Show Blindspot Overlay (C3X or C4): Lights up the left or right edge of the screen in red when your vehicle's blind-spot sensor sees a car. Very helpful on highways. Default: on.

Lane Change Animation (C3X Only): Highlights the lane you are changing into. It pulses red while the blind spot is occupied. Default: off.

Park Sensors (C3X Only): Shows the park sensor zones in the lower right while something is near. Ford turns the sensors on below about 11 mph. Default: off.

Show Confidence Ball (C3X or C4): Shows the confidence ball on the left edge of the screen. On the C3X, this adds the Comma4 style confidence ball to the UI. Default: on.

Show MADS Beam (C3X or C4): In MADS (steering only), draws a colored beam behind the confidence ball. When off, the ball itself takes the MADS color, as in sunnypilot. Needs Show Confidence Ball. Default: on.

Hide Onroad Border (C3X or C4): When toggled on, this will hide the colored border around the driving view which typically indicates the status of the device (Offline, Online, MADS, Driver Override). Default: off.

Hide Onroad Fade (C4 Only): When toggled on, this will hide the black faded area around the bottom edge of the Comma4 screen. Default: off.

Show Brake Status (C3X or C4): This toggle enables showing the status of the brake lights on the UI. This includes if the brakes are engaged by the adaptive cruise control, not just the brake pedal is pressed by the user. On the C3X, this is accomplished by setting the current speed to red when the brake lights are active. On the C4 this is accomplished by setting the steering icon to red. Default: off.

Show Battery Temp (C3X or C4, Hybrids and EVs): Shows the high-voltage battery temperature icon, with an arrow when the coolant is heating or cooling it. Default: off.

Display Road Name (C3X Only): This toggle displays the name of the current road you are on at the top-left center of the screen, to the right of the max speed setpoint. This feature requires offline maps to be downloaded for your current area, and for the mapd process to successfully resolve your street name. It's in the sunnypilot **Visuals** menu, not the BluePilot menu. Default: off.

Show Radar Lead Overlay (Ford ACC) (C3X Only): This toggle will enable an overlay based on the lead vehicle detected by the system, when you use the stock Ford ACC. The overlay displays the distance to the vehicle, the current speed of the vehicle, and the follow time to the vehicle. Default: on.

- Radar Overlay Size: Small, Medium or Large. Default: Medium.
- Radar Overlay Style: Boxes (three boxes under a large chevron) or Tag (one small tag beside the lead chevron). The Rendered scene always uses the tag. Default: Boxes.

Lower Right Display (C4 Only): Choose what extra info appears at the bottom right of the screen: – Off (cleanest) – Lead car speed – Your current speed – Lead car distance – Time to lead car. Most new users pick "Lead car speed" or "off". Default: off.

Show Hybrid/EV Battery Status (C3X Only, CANFD Vehicles Only): Enable an overlay on the bottom left of the screen which will show the status of your hybrid or EV battery. The data includes state of charge, voltage, and amps. Default: off.

Show Hybrid/EV Power Flow (C3X or C4, CANFD Vehicles Only): A visual representation of the Ford Powerflow bar placed on the screen. On the Comma3X, the torque becomes integrated into the power flow meter when enabled. This includes an indication of power out of the motor or regen into the motor, as well as the current mode (EV, Hybrid, ICE only) and the reason for the current mode. On the Comma4, this is a vertical bar on the left side of the screen. There is no text for status on the Comma4 UI. Default: off.

Hybrid/EV Gauge Size (C3X Only): Small or Large, for the battery and power flow gauges. Default: Small.

Hybrid Gauge Style (C3X Only): Select either the classic flat style powerflow gauge, or a new Comma4 torque bar inspired arch shape. Default: Flat.

Hybrid/EV Power Flow Style (C4 Only): Select either a flat vertical power flow gauge on the left side of the screen, or a round gauge that animates around the steering wheel. Default: flat.

External GPU Badge (C4 Only): Shows a badge on the driving screen for an external GPU running the big driving model (see [External GPUs for openpilot](/getting-started/external-gpus-for-openpilot/)). Off, Always, or Warnings (only when there is a problem). Default: Always.

- External GPU Badge Style: Badge (a colored badge with the power draw) or Icon (the eGPU logo with the power draw, a load bar and the temperature). Default: Badge.
- External GPU Heat Bar: with the Badge style, adds a bar showing how close the GPU is to its temperature limit. Default: off.

## Driving Behavior Control Settings (All Devices and Vehicles)

### Longitudinal Tuning

These settings are under **Longitudinal Tuning** on the C3X and **long. tuning** on the C4.

Bypass BP Longitudinal Control: This toggle will bypass the bluepilot longitudinal optimizations and apply stock openpilot longitudinal ACC controls. This toggle has no effect if stock ford ACC is being utilized. Default: off.

Disable Downhill Compensation: When using openpilot longitudinal controls, this will prevent the brakes from being applied when going downhill in an attempt to not speed up. Most Ford vehicles handle this automatically, and having OpenPilot also sends the signal results in very sharp, jerky braking when going downhill. Default: off.

### Lateral Tuning

These settings are under **Lateral Tuning** on the C3X and **lat. tuning** on the C4. On the C4, Primary Control Variable is on the **bluepilot** screen itself.

Steering Support: Shows how BluePilot steers your vehicle and why. Tap it for the steering module's part numbers and how the car was matched. It's filled in after the car has been started once with this software.

Database Tuning (Alpha): At each start, BluePilot reads the steering module's software and, when it is in BluePilot's database, steers with the tuning the database holds for that module. The BluePilot lateral tuning below is then not used, and is greyed out. When it's off, or the module doesn't answer or isn't in the database, BluePilot's lateral control and its tuning steer. Change it with the car off: it applies at the next start. Default: off.

Disable BP Lateral Control: This toggle will bypass all bluepilot lateral optimization and apply stock openpilot lateral controls. Useful for determining if your lateral issues are driven by the model or your tuning parameters. Change it with the car off: it applies at the next start. Default: off.

Primary Control Variable: Choose between curvature or angle for the primary control variable. The Angle Tuning and Curvature Tuning settings below apply only to the one you pick. Default: Curvature.

Disable Lane Change Under Speed: This toggle allows you to set a minimum speed under which nudgeless lane changes will not take place: below it, lateral control pauses while the blinker is on. Useful if you find your vehicle attempting to change lanes into the median when you turn on your blinker to make a turn. The C4 calls it "Disable Auto Lane Change Under Speed". Default: off.

Minimum Speed to Pause Lane Change: The speed for the toggle above. Range 5 - 50 mph. Default: 20 mph.

Show Lateral Control Mode: This will display a C for curvature, an A for angle, or OP if bluepilot lateral control is disabled. Default: off.

Show Steering at Limit: Shows a small, silent "Steering at Limit" note when the steering module is at its torque limit in a curve but the car is still making the turn. Some modules reach the limit in most curves. The "Turn Exceeds Steering Limit" alert still sounds when the car runs wide. Default: off.

The C4's lat. tuning screen also has sunnypilot's lane change settings (Auto Lane Change by Blinker, Delay with Blind Spot, Road Edge Detection). On the C3X they're under **Steering → Customize Lane Change**.

### Angle Tuning

Low Speed Adjustment Factor (Angle): An adjustment factor for how aggressively the steering wheel is applied at low speeds (approximately 20mph). Can be increased if the steering wheel is not providing enough turn, or decreased if it is providing too much turn. Range is 0.5 - 1.5 with a default of 1.0.

High Speed Adjustment Factor (Angle): An adjustment factor for how aggressively the steering wheel is applied at high speeds (approximately 70mph). Can be increased if the steering wheel is not providing enough turn, or decreased if it is providing too much turn. Range is 0.5 - 1.5 with a default of 1.0.

High Speed Low Curve Adjustment Factor (Angle): An adjustment factor to weaken or strengthen the steering torque signal on high-speed straightaways. Increase to correct for a slow side-to-side wander or decrease to correct for a faster ping-pong behavior. Range 0.25 - 1.25 with a default of 1.0.

Lane Change Factor High (Angle): This tuning parameter affects how aggressively lane changes are implemented from the model. A factor of 1.0 would be exactly what the model asked for. This is mostly not needed in angle control, but some larger vehicles have needed to run a number around 1.05 or 1.10 to prevent failed lane changes occasionally. Range 0.85 - 1.5 with a default of 1.0.

Enable Lane Positioning (Angle): Nudges the vehicle toward the true center of the lane lines, plus the In-Lane Offset, in angle control. Default: off.

Enable Lanefull Mode (Angle): Centers on the lane lines when they can be trusted. When off, lane positioning applies only the In-Lane Offset to the model's path. Needs Enable Lane Positioning. Default: on.

In-Lane Offset (Angle): Pushes the vehicle to one side of the lane, as the curvature setting below does. Range -0.5 to 0.5 with a default of 0.0. Needs Enable Lane Positioning.

Lane Centering Strength (Angle): How much authority the lane centering has compared with the model's own path. Range 0.0 - 1.0 with a default of 0.25. Needs Enable Lane Positioning.

### Curvature Tuning

Enable Human Turn Detection: Helps the steering wheel reset after you make a turn so it doesn't fight you. Can occasionally show "steering unavailable" above 20 mph. Most users leave on. Default: on.

Lane Change Factor High (Curvature): This tuning parameter affects how aggressively lane changes are implemented from the model. A factor of 1.0 would be exactly what the model asked for, and a factor of 0.5 would be half of what the model asked for. Lowering this number can smooth out lane changes, but having it too low will result in the model asking for an extra amount of movement, and then an aggressive lane change will commence. Most users report good results in the 0.75 - 0.85 range. Range 0.5 - 1.0 with a default of 0.85.

Enable Lane Positioning (Curvature): Uses extra logic (path angle) to assist keeping you centered in the lane. This can help a vehicle that wanders, or hugs one shoulder, but it can also result in twitchy steering if the associated tuning parameter (Centering PID Gain) is incorrect. This option is also required when using the BluePilot "In-Lane Offset" feature. Default: off.

Enable Lanefull Mode (Curvature): This will attempt to force the vehicle to center within lane lines when they are present. Stock OpenPilot steering controls do not consider lane lanes, rather they consider the entire situation, including obstacles on the side of roads, construction barriers, etc. This setting can be helpful on well-marked highways with clear lane lines to reduce wandering. It's off while Blendful (Models menu) is on. Default: off.

In-Lane Offset (Curvature): A parameter which will push the vehicle to the left (negative numbers) or the right (positive numbers) within the lane. This is helpful if a model hugs one side or the other, or if your mount is not centered. Too high of numbers will cause twitchy steering or ping pong. Most users can achieve 0.05 - 0.1 offset in either direction with minimal side effects. Range -0.5 to 0.5 with a default of 0.0.

Use Custom Tuning Profile (Curvature): Unlocks the advanced options below. Only turn on if you want to fine-tune. Default: off. Please read the article on predicted curvature before attempting to adjust the tuning parameters ([Desired Curvature versus Predicted Curvature and why it matters for Ford](/ford-controls/desired-curvature-versus-predicted-curvature-and-why-it-matters-for-ford/))

Predicted Curvature Blend Ratio High (Curvature): For curves / higher-curvature sections. This blends the car's desired path with the model's predicted path in curves for smoother steering. Higher numbers keep things very smooth but can cause ping-pong inside curves. Lower numbers make steering more aggressive and quicker to follow the curve. Most users like 0.4–0.6. Range 0.0 - 1.0. Default: 0.4.

Predicted Curvature Blend Ratio Low (Curvature): For straight roads / low-curvature sections. This blends the car's desired path with the model's predicted path to make steering smoother on straightaways. Higher numbers make steering very smooth but can cause slow wandering or "ping-pong" (slow side-to-side drifting). Lower numbers make steering more responsive and aggressive. Most users like 0.4–0.6. Range 0.0 - 1.0. Default: 0.4.

Centering PID Gain (Curvature): Controls how strongly the system centers the vehicle on straight roads. Higher = stronger centering but can feel twitchy. Change only in small steps. It applies whenever Enable Lane Positioning is on. Range 0.0 - 50.0. Default: 1.0.
<!-- TODO: confirm. The lateral library says this gain applies whenever lane positioning is on; the C3X menu's description says only with Use Custom Tuning Profile on. -->

## JetLink (C4 Only)

These settings are under **jetlink** on the C4. See [External GPUs for openpilot](/getting-started/external-gpus-for-openpilot/) for the hardware.

Big Model Link: Runs the big driving model on a device running JetLink on the comma's USB-C port. USB: a Jetson, Mac or PC, or an Android phone through a USB 3 hub. iOS: an iPhone or iPad. Phones are experimental. The comma must be powered from the car harness, not that port. While the link holds the port, ADB over USB is unavailable; the Companion app over Bluetooth and Wi-Fi still works. Change it with the car off. Default: Off.

JetLink: Charge Phone: Lets a phone running JetLink charge from the comma's USB-C port. Charging the phone draws extra power through the comma, and a supply that can't carry it restarts the comma. Use it only on harness power. Change it with the car off. Default: off.
