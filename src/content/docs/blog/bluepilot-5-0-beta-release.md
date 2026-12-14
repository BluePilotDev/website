---
title: BluePilot 5.0 Beta Release
description: 🎉 BluePilot 5.0.0 Beta Release 🎉 We’re excited to announce the BluePilot 5.0.0 Beta release! This is our most comprehensive update yet, bringing a…
date: 2025-10-28T12:00:00Z
authors: ajzride
tags:
  - Releases
excerpt: 🎉 BluePilot 5.0.0 Beta Release 🎉 We’re excited to announce the BluePilot 5.0.0 Beta release! This is our most comprehensive update yet, bringing a…
lastUpdated: 2025-10-30T12:00:00Z
wp_url: https://bluepilot.dev/2025/10/28/bluepilot-5-0-beta-release/
---

## 🎉 BluePilot 5.0.0 Beta Release 🎉

We're excited to announce the **BluePilot 5.0.0 Beta** release! This is our most comprehensive update yet, bringing a completely redesigned user interface, powerful new features, and significant performance improvements.

installer.comma.ai/BluePilotDev/bp-5.0-beta

### 🚀 What's New

#### Based on sunnypilot v2025.001.000

This release includes all the latest features from sunnypilot 0.10.1.0, including:

-   **Acceleration Personality** (Eco, Normal, Sport modes with real-time switching)
-   **Dynamic Personality** that adapts to your driving conditions
-   **Enhanced Blind Spot Monitor** for supported Toyota platforms
-   **Drive Mode Selector** for Toyota vehicles
-   AGNOS 13.1 support

#### 🎨 Complete UI Overhaul

**Redesigned Settings Menu**

-   Reorganized into focused panels: Device, Display, Network, Vehicle, Toggles, Cruise, Steering, Developer, and Visuals
-   Improved navigation and discoverability
-   Cleaner, more intuitive layout

**Enhanced BluePilot Sidebar**

-   WiFi status display with SSID and signal strength
-   Improved network information card with quick access to settings
-   Memory usage monitoring (removed constant fan animation)
-   Better thread safety and smoother rendering

**Beautiful Onroad UI**

-   Enhanced lane lines, road edges, and path rendering with glow effects
-   Smoother curve tracking with improved path smoothing to reduce swaying
-   Better color consistency and refined rendering logic
-   Refactored overlay system for improved modularity and performance

#### 📊 New Routes Panel (Beta)

View your dashcam footage directly on your device!

-   Video playback with hardware decoding
-   Route cards for easy navigation through your drives
-   Thumbnail previews for quick access
-   Web-based routes viewer for logs and cereal data
-   Frame reader and video controller for smooth playback

*Note: This feature is in beta and may have performance issues on some devices*

#### 💻 Software Management Revolution

**New Software Panel**

-   Integrated updater with real-time status reporting
-   Branch management and easy switching
-   Model selection interface for quick driving model changes
-   Git manager integration
-   Improved power management during updates (cross-platform support)

**Enhanced Updater Stability**

-   Fixed crashes on built branches without submodules
-   Better error handling and recovery
-   Enhanced logging for easier troubleshooting

#### 🛠️ Developer Tools

**Customizable Debug Panel**

-   Adjustable settings for debugging
-   Better metrics display and organization
-   Conditional building - only builds when needed
-   Improved width utilization

**Enhanced Logging System**

-   New logging class for consistent debug output
-   Updated all BluePilot files to use new system
-   Better log categorization

**UI Crash Detection**

-   Improved error reporting with stacktrace collection
-   Watchdog detector for identifying UI crashes
-   Better debugging capabilities

#### 🌐 Network Improvements

-   WiFi management with connection status
-   Signal strength indicators
-   Improved WiFi list and metered connection controls

#### 🚗 Vehicle Features

**Improved Brake Status Indicator**

-   Now uses brake light CAN signal when available
-   More accurate braking status display

**Enhanced Radar Overlay**

-   Speed display now matches system units (mph/kph)

**Stop Sign Overlay**

-   Better positioning and rendering
-   Enhanced visual effects
-   Improved detection logic

**Hybrid Drive Battery Gauge**

-   More accurate battery percentage calculations
-   Fixed scaling issues with sidebar
-   Better integration with vehicle data

#### ⚙️ Lateral Controls

-   New option to bypass BluePilot lateral controls for testing
-   Proper curvature limits when BP lateral is disabled

#### 🎨 Brightness Control

-   Perceptual brightness correction for better viewing
-   More responsive adjustments
-   Better user interaction feedback

### 🔧 Under the Hood

**Performance Optimizations**

-   Refactored BluePilot renderer for better performance
-   Integrated lead tracking and stop detection into ModelRendererBP
-   Removed deprecated functions
-   Enhanced frame state updates
-   Better lane line mapping using model transform directly

**Menu System Architecture**

-   Better JSON parsing for control definitions
-   Improved control visibility conditions
-   Enhanced panel action system
-   Split into focused panel JSON files for easier maintenance

### ⚠️ Breaking Changes

**Removed Features**

-   GForce Meter from HUD (replaced by new overlay system)

### 🐛 Known Issues

-   Routes Panel video playback is in beta and may have performance issues on some devices
-   Some features are still being refined and may see further improvements

### 📥 Installation

To install the bp-5.0-beta branch:

1.  Navigate to Settings → Software Panel
2.  Select branch: `bp-5.0-beta`
3.  Check for updates

### 🙏 Acknowledgments

This release represents months of work refining and enhancing the BluePilot experience. We want to thank:

-   The sunnypilot team for their excellent foundation
-   Our community testers for their valuable feedback
-   All contributors who helped make this release possible

### 💬 Feedback

As this is a beta release, we encourage you to report any issues or provide feedback. Your input helps us make BluePilot better for everyone!

---

**Happy driving! 🚗💨**
