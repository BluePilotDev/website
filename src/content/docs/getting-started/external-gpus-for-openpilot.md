---
title: "External GPUs for openpilot: Chestnut, Jetson Orin Nano and JetLink on iPhone"
description: What an external GPU adds to BluePilot, the three ways to get one into your Ford, what each costs, and the BluePilot underseat mounts that hold them.
sidebar:
  label: External GPUs (eGPUs)
  order: 8
draft: true
---

<!--
  DRAFT: hidden from the live site while `draft: true` is set. It shows in `npm run dev`.
  Before publishing, check every TODO below, then delete the `draft: true` line.
  Prices were checked on 2026-12-16 (USD, before tax).
-->

Your comma device drives with a small driving model that fits on its own phone-class chip. openpilot also has much
bigger driving models, too heavy for the comma to run fast enough on its own. An **external GPU** (eGPU) is a separate
computer, connected to the comma's USB-C port, that runs a big model for it. The comma sends it the camera frames 20
times a second and drives on what the big model sends back.

There are three ways to do this with BluePilot today:

| | comma Chestnut | NVIDIA Jetson Orin Nano Super | iPhone or iPad with JetLink |
|---|---|---|---|
| Made by | comma (official) | NVIDIA hardware, JetLink software | Apple hardware, JetLink software |
| comma device | comma four only | comma four or comma 3X | comma four or comma 3X |
| Rough cost | $899 ready to drive | about $450 to $500 | $0 to $80 if you already own a suitable phone |
| Setup | Plug in | About an hour, needs a monitor and keyboard once | Install an app, plug in |
| Status | Official comma product | Experimental | Experimental |
| BluePilot mount | Yes, with protective grill | Yes, needs a specific case | No, use a phone mount |

<!-- TODO: confirm the BluePilot release each option needs. 7.1 release notes name "Chestnut eGPU or JetLink eGPU";
     the 7.1 changelog lists JetLink for "an iPhone or Mac over USB". Is the Jetson (USB link) supported on 7.1? -->

## What you get from a big model

- **A much larger model.** comma says the first Chestnut-class model has 30 times more parameters and uses 100 times
  more computation than the current on-device model.
  <!-- TODO: add BluePilot's own impressions of what the big model does better on Ford drives. -->
- **The comma's own model is still the backup.** The small model drives until the big model is ready, and takes back
  over if the eGPU stops answering. You stay engaged; the car keeps steering on the small model.
- **Nothing to choose while driving.** Once it's set up, the big model loads when the comma starts. The **Driving
  Models** card on the home screen shows which model is driving.

What it doesn't change: BluePilot's Ford controls, your settings and what the car is able to do. An eGPU makes the
model smarter; it doesn't make the steering stronger or lift Ford's limits.

:::caution[Switching models is a step change]
When the big model hands back to the small one, what steers the car changes in an instant. With JetLink the comma
chimes once and shows **Big Model Lost**. Keep your hands ready to take over, as always, and especially in the first
weeks with a new setup.
:::

:::note[Big models read lanes narrower]
On the same road a big model places the lane lines closer to the car than the small model does. In angle mode,
lane centering does less as the lane reads narrower, so with a big model driving it does less on narrow lanes.
Curvature mode isn't affected, and neither is angle mode while Blendful is on.
:::

<!-- TODO: the note above is from the JetLink docs on the BluePilot dev branch (2026-12-16). Confirm it applies to the
     release this article points readers to, and to Chestnut as well as JetLink. -->

## Option 1: comma Chestnut (official)

[Chestnut](https://comma.ai/shop/chestnut) is comma's own eGPU: a small USB-to-PCIe dock that holds a desktop
graphics card. It's the plug-in option: openpilot detects it and loads the big model at start-up, with no settings to
change. In BluePilot it comes from sunnypilot's Chestnut support, added in
[BluePilot 7.1](/blog/bluepilot-7-1-is-going-live-today/).

comma sells it in two versions:

| Version | Price | What's included | Ships in |
|---|---|---|---|
| Ready to drive | $899 | Chestnut dock and aluminum base, **AMD Radeon RX 9060 8 GB**, 3 m USB 3 cable, 12 V car power cable, mounting strips | 4 to 12 weeks |
| eGPU dock only ("tiny chestnut") | $249 | Chestnut dock and base, 1 m USB4 cable, ATX power adapter, 8-pin GPU power cable. **No GPU, no car power cable** | 2 to 6 weeks |

Shipping is free in the US and $30 elsewhere. comma offers a 30-day money-back trial and a one-year hardware warranty.

**Buy the ready-to-drive kit** unless you already have a suitable graphics card and know how you'll power it in the
car: the dock-only version is aimed at people bringing their own GPU and power supply.

What you need:

- A **comma four**. comma supports Chestnut on the comma four only, not the comma 3X.
- The Chestnut ready-to-drive kit: **$899**.
- Somewhere to put it. comma suggests the passenger footwell, or under the passenger seat if there's room. In a Ford,
  the [BluePilot eGPU mount](#bluepilot-underseat-mounts) holds it under the passenger seat behind a protective grill.

:::caution[Power]
Chestnut runs from the car's 12 V socket. Check that the socket you use can carry it, and that it's powered when the
car is running. A GPU on a weak or switched socket can drop out, and the comma then drives on its small model.
:::

<!-- TODO: add the 12 V socket / outlet advice for Ford models (which socket, is it always-on, F-150 Pro Power?). -->

## Option 2: NVIDIA Jetson Orin Nano Super with JetLink

The [Jetson Orin Nano Super Developer Kit](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/)
is a small NVIDIA computer built for AI. It runs [JetLink](https://github.com/zoompilot/jetlink), open-source software
by Zeph Leggett that serves openpilot's big models to the comma over a USB 3 cable. BluePilot includes JetLink.

It costs about half as much as Chestnut, and works with the comma 3X as well as the comma four. The trade-off is setup:
you install NVIDIA's JetPack system and then JetLink on the Jetson, which takes about an hour and needs another
computer, a monitor and a keyboard the first time.

What you need:

| Item | Approximate price | Notes |
|---|---|---|
| Jetson Orin Nano Super Developer Kit (8 GB) | $399 | NVIDIA list price. It was $249 until NVIDIA raised it in July 2026; some pages still show the old price. |
| Storage: 64 GB or larger microSD card, or an NVMe SSD | $15 to $60 | An NVMe SSD is faster to set up and boot. |
| 12 V car plug to DC barrel cable | $10 to $20 | Plug **5.5 mm outer, 2.5 mm inner, center-positive**, rated **25 W or more**. |
| USB 3 USB-A to USB-C data cable | $10 to $15 | Must be USB 3 and a data cable, not charge-only. |
| Waveshare aluminum case for Jetson Orin (JETSON-ORIN-CASE-A) | about $12 to $25 | **Needed for the BluePilot mount.** About $12 from Waveshare, more on [Amazon](https://www.amazon.com/dp/B0CG38BS5S). |
| BluePilot eGPU mount, Jetson version | TODO: price | See [below](#bluepilot-underseat-mounts). |
| **Total** | **about $450 to $530, plus the mount** | |

The Jetson needs its own power: the comma can't power it, and with JetLink on, the comma's USB-C port supplies no power
at all. JetLink's guide recommends a 12 V socket that stays on with the ignition off, so the Jetson can sleep while
parked (about 0.3 W) and wake with the comma. A socket that switches off with the car works too; the Jetson then boots
each drive, and the big model is ready about 30 seconds after power-on.

To set it up, follow [JetLink's Jetson guide](https://github.com/zoompilot/jetlink/blob/main/docs/jetson.md), then turn
the link on in BluePilot (see [Turning on JetLink](#turning-on-jetlink)).

## Option 3: iPhone or iPad with JetLink

Recent iPhones and iPads have a fast neural engine that can run a big model. The JetLink app turns one into an eGPU:
plug it into the comma's USB-C port, keep the app open on screen, and the comma drives on the big model.

If you already own a suitable device, this is by far the cheapest option. It's also the most experimental one: the
phone has to stay plugged in, awake, cool and on the JetLink screen for the whole drive.

You need a device that is **USB-C and USB 3**, on **iOS or iPadOS 26.1 or later**:

| Works (USB 3) | Doesn't (USB 2 only) |
|---|---|
| iPhone 15 Pro, 15 Pro Max and later **Pro** models | All other USB-C iPhones, including the non-Pro iPhone 15, 16 and 17 |
| iPad Pro, iPad Air and iPad mini with USB-C | iPad (10th generation), iPad (A16) |

What you need:

| Item | Approximate price | Notes |
|---|---|---|
| A suitable iPhone or iPad | You already own it | Needs about 7 to 12 GB free to download and prepare a model. |
| JetLink app | Free | Installed through Apple's TestFlight beta app: [join the JetLink beta](https://testflight.apple.com/join/DAsYk5sP). |
| USB 3 USB-C to USB-C data cable | $15 to $30 | The cable in the iPhone box is USB 2 and won't do. |
| Powered USB 3 USB-C hub (recommended) | $25 to $60 | Keeps the phone charging during the drive. JetLink's guide says a direct cable can be unreliable. |
| Phone or tablet mount | $15 to $40 | The app has to stay on screen, so mount the device where it stays cool and doesn't block your view. |
| **Total** | **about $0 to $130**, if you own the device | |

<!-- TODO: recommend specific cable / hub / mount products that the BluePilot team has tested, with links. -->

Before driving, run the app's **Benchmark** with the phone in its mount and charging. It should say **Fast Enough**
for 20 frames a second; **Tight** or **Too Slow** means the phone can't keep up. Run the 10-minute test as well: phones
slow down as they get hot. See [JetLink's iPhone guide](https://github.com/zoompilot/jetlink/blob/main/docs/iphone-app.md).

:::note[Other devices that run JetLink]
JetLink also runs on an Apple silicon Mac, a Linux PC with an NVIDIA GPU, and (experimentally) an Android phone with
USB 3. They're less practical to leave in a car, but the same BluePilot setting works for them. See
[JetLink's guides](https://github.com/zoompilot/jetlink#quick-start).
:::

## Turning on JetLink

For the Jetson and the iPhone, set up the device first with JetLink's guide, then on the comma, **while parked**:

1. Open the JetLink settings: on the comma 3X, `Settings` ▶ `BluePilot` ▶ **JetLink**; on the comma four, the
   **jetlink** screen of the BluePilot menu.
2. Set **Big Model Link (JetLink)** to **USB** for a Jetson, or **iOS** for an iPhone or iPad. Where JetLink's own guide
   says to set *Settings > Models > Jetlink*, use this setting instead.
3. Connect the device to the comma's USB-C port, and stay parked and online while it prepares the model. **JetLink
   Status** shows *Preparing* with a percentage; the first build of a model takes minutes.
4. When the status reads **Ready**, the big model takes over the next time you engage. While it drives, the status
   reads **Big model driving**.

The comma must run from the car harness: with the link on it draws no power from its USB-C port, and it can't power
the Jetson or charge the phone over a direct cable unless you turn on **JetLink: Charge Phone**. The comma's USB-C port
can serve JetLink or Chestnut, not both at once.

<!-- TODO: confirm these menu paths and setting names against the release this article points to. -->

## BluePilot underseat mounts

BluePilot makes an eGPU mount for Ford passenger seats, in two versions: one for **Chestnut**, with a protective grill
over the GPU, and one for the **Jetson Orin Nano** in the Waveshare case listed above. Order either from the
[Ford eGPU mount order page](https://bluepilot.dev/chestnut-mount-order-page/) in the BluePilot store.

- It **snaps in under the passenger seat** and fits most Ford passenger seats: clips go into three square holes in the
  seat pan.
- It comes with a **stick-on shroud** that stops the passenger seat being lowered onto the eGPU, which could damage it
  in cars and smaller SUVs. The seat still slides forward and back. Trucks have more room under the seat.
- Lead time is up to one week. Outside the US, ask on the [BluePilot Discord](https://discord.gg/NvPz2SZdR) before you
  order.

<!-- TODO: mount prices (Chestnut version, Jetson version), and whether the Chestnut version fits the ready-to-drive
     kit's RX 9060 as shipped. The order page's form (Fluent Forms #14) wasn't in the WordPress export. -->

:::caution[Check your seat first]
We haven't been able to inspect every year of every model. Before you order, look under your passenger seat and check
that all three square holes are there.
:::

![The underside of a Ford passenger seat, with the three square holes in the seat pan circled in red. The mount's clips go into these holes.](../../../assets/articles/external-gpus-for-openpilot/seat-pan-square-holes.jpg)

![The Chestnut mount under a Ford passenger seat, seen from the rear footwell. A black honeycomb grill covers the eGPU between the seat rails.](../../../assets/articles/external-gpus-for-openpilot/chestnut-mount-with-grill.jpg)

![The Jetson Orin Nano in its black Waveshare case, hanging from the BluePilot mount under a Ford passenger seat.](../../../assets/articles/external-gpus-for-openpilot/jetson-orin-nano-mount.jpg)

## Which one should I get?

- **You want it to just work, and you have a comma four:** Chestnut ready to drive, with the BluePilot mount.
- **You have a comma 3X, or want to spend less, and don't mind an hour of setup:** the Jetson Orin Nano Super, with
  the BluePilot mount.
- **You already own an iPhone 15 Pro or newer Pro, or a USB-C iPad Air, Pro or mini:** try JetLink on it first. It costs
  little, and shows you what a big model does on your roads before you spend more.

Questions, or results to share? Post in the [BluePilot Discord](https://discord.gg/NvPz2SZdR).
