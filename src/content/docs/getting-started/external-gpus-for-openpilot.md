---
title: "External GPUs for openpilot: Chestnut, Jetson Orin Nano and JetLink on iPhone"
description: What an external GPU adds to BluePilot, the three ways to get one into your Ford, what each costs, and the BluePilot underseat mounts that hold them.
sidebar:
  label: External GPUs (eGPUs)
  order: 8
draft: false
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
| Rough cost, with the BluePilot mount | $989 (ready-to-drive kit $899, mount $90) | about $530 to $620 | about $0 to $130 if you already own a suitable device |
| Setup | Plug in | About an hour, needs a DisplayPort monitor (or an HDMI TV with an adapter) and keyboard once, plus fuse-box wiring | Install an app, plug in |
| Status | Official comma product | Experimental | Experimental |
| BluePilot release | 7.1 and newer | 7.1 and newer | 7.1 and newer |
| BluePilot mount | Yes, $90, with protective grill | Yes, $60, needs a specific case | No, use a phone mount |

BluePilot 7.1 and newer support Chestnut and every form of JetLink: the Jetson, iPhone and iPad, Apple silicon Macs
and Linux PCs.

## What you get from a big model

- **A much larger model.** comma says the first Chestnut-class model has 30 times more parameters and uses 100 times
  more computation than the current on-device model.
- **Much smoother braking.** In our experience the biggest gain is in longitudinal control (speed and braking). A big
  model plans further ahead and reacts sooner, so slowing for traffic and stopping feel far smoother and more natural,
  closer to how a good driver brakes.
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

:::note[Trucks and large SUVs: big models read lanes narrower]
On taller vehicles, such as trucks and large SUVs, a big model places the lane lines closer to the car than the small
model does. In angle mode, lane centering does less as the lane reads narrower, so with a big model driving it does
less on narrow lanes. Curvature mode isn't affected, and neither is angle mode while Blendful is on. Cars and smaller
SUVs don't appear to be affected. We're working on a fix.
:::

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
  the [BluePilot Chestnut mount](#bluepilot-underseat-mounts) (**$90**) holds it under the passenger seat behind a
  protective grill.

Total with the mount: **$989**.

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
computer, a monitor and a keyboard the first time, and you wire it into the car's fuse box.

**The Jetson's setup needs a screen it can drive: either a monitor with a DisplayPort input, or a DisplayPort to HDMI
adapter cable and a TV.** The Jetson has a DisplayPort output and no HDMI port, so an HDMI-only monitor or TV won't work
without the adapter.

:::tip[Why many owners prefer the Jetson]
The Jetson is a small, closed box built to run in machines, a much better fit for a car than Chestnut's bare desktop
graphics card. It takes a little more work to set up, but many BluePilot owners think it's the better option for that
reason.
:::

What you need:

| Item | Approximate price | Notes |
|---|---|---|
| Jetson Orin Nano Super Developer Kit (8 GB) | $399 | NVIDIA list price. It was $249 until NVIDIA raised it in July 2026; some pages still show the old price. |
| Storage: 64 GB or larger microSD card, or an NVMe SSD | $15 to $60 | An NVMe SSD is faster to set up and boot. |
| [Nilight Micro2 add-a-fuse (fuse tap), 10-pack](https://www.amazon.com/dp/B08G1KPX7W) | $8 to $15 | For **Micro2** fuse slots, with 16 AWG leads. It comes with 20 A fuses: **fit a 5 A Micro2 fuse** in the new circuit instead. Check that your fuse box takes Micro2 fuses before buying. |
| [5.5 mm DC power pigtail](https://www.amazon.com/dp/B0B6HSJRVH) | $5 to $12 | **5.5 mm outer, 2.5 mm inner**, wired **center-positive**: center to the add-a-fuse lead, sleeve to ground. |
| 16 AWG wire, long enough to reach from the fuse box to under the passenger seat | $8 to $15 | Plus crimp butt connectors to join it to the fuse tap and the pigtail. |
| [USB 3 USB-A to USB-C data cable, about 16 ft](https://www.amazon.com/dp/B0FH95ZPH9) | $15 to $25 | Long enough to run from the comma, around the headliner and door pillar, to under the seat. Must be USB 3 and a data cable, not charge-only. |
| [90° USB 3 adapter](https://www.amazon.com/dp/B0D47TSTV9) | $5 to $12 | Goes on the Jetson end, under the seat, so the cable turns tight against the Jetson and stays clear of the power seat's moving parts. |

<!-- TODO: confirm the 90° adapter's connector. The Jetson's host ports are USB-A (JetLink connects from a USB-A port),
     so the adapter at the Jetson end should be a USB-A right-angle adapter, or the cable's ends differ from the listing. -->
| [DisplayPort to HDMI adapter cable](https://www.amazon.com/dp/B0D83R11CZ) (only if you don't have a DisplayPort monitor) | $10 to $20 | For the one-time setup on an HDMI TV or monitor. It must be **DisplayPort to HDMI**: these cables only work in one direction. Not included in the total. |
| Waveshare aluminum case for Jetson Orin (JETSON-ORIN-CASE-A) | about $12 to $25 | **Needed for the BluePilot mount.** About $12 from Waveshare, more on [Amazon](https://www.amazon.com/dp/B0CG38BS5S). Watch the [case installation video](https://www.amazon.com/vdp/06bd04dffc8947c9ad5f164f6a24c386) before you assemble it. |
| BluePilot Jetson mount | $60 | See [below](#bluepilot-underseat-mounts). |
| **Total** | **about $530 to $620** | |

The Jetson needs its own power: the comma can't power it, and with JetLink on, the comma's USB-C port supplies no power
at all. We suggest wiring it to the fuse box in the driver's side footwell with an add-a-fuse and a 5.5 mm barrel plug:
it's tidy, stays hidden, and keeps the 12 V sockets free. The supply must deliver at least 25 W (about 2 A at 12 V).

Choose the fuse slot by how you want the Jetson to behave:

- **A slot that stays powered with the ignition off** (recommended by JetLink): the Jetson sleeps while parked, using
  about 0.3 W, and the comma wakes it. Pick **Always on** in the JetLink installer.
- **A slot that switches off with the ignition:** the Jetson boots each drive, and the big model is ready about 30
  seconds after power-on. Pick **Switched** in the installer.

<!-- TODO: list known-good fuse slots for common Fords (F-150, Maverick, Bronco, Escape, Mach-E). -->

:::caution[Fuse taps]
Put the add-a-fuse in the slot the right way round (the original fuse stays in the tap), and ground the pigtail to a
bare metal bolt. If you'd rather not touch the fuse box, a 12 V socket plug to 5.5 × 2.5 mm barrel cable rated 25 W or
more works too.
:::

### Installing the Jetson in your Ford

comma doesn't document JetLink, so this is how BluePilot owners install it. Set up the Jetson's software on the bench
first (see below), then fit it in the car. Plan on an hour or two for the wiring and trim work.

1. **Fit the mount and the Jetson.** Clip the [BluePilot Jetson mount](#bluepilot-underseat-mounts) into the three
   square holes under the passenger seat, and fit the Jetson in its Waveshare case to the mount. Waveshare's
   [case installation video](https://www.amazon.com/vdp/06bd04dffc8947c9ad5f164f6a24c386) shows how the case goes together.

   :::caution[Leave the case's jumper out]
   When you assemble the Waveshare case, **don't install the jumper.** Left out, it keeps the Jetson from powering on
   by itself.
   :::

   <!-- TODO: confirm with the power setups above. JetLink's "Switched" setup relies on the Jetson booting by itself
        when power returns; check that leaving the jumper out doesn't stop that. -->
2. **Run the USB cable.** Plug the USB-C end of the cable into the comma's USB-C port. Tuck the cable up into the
   rearview mirror cover, along under the headliner to the passenger side, then down the passenger
   door pillar trim, through the kick panel and under the door sill trim. Fish it under the carpet to an existing
   opening below the seat. Fit the 90° adapter to the Jetson and plug the cable into it, so the cable runs flat
   against the Jetson and clear of the seat's motors and rails as the seat moves.
3. **Tap the fuse box.** Pull the fuse from the slot you've chosen (see the slot choice above), put it in the add-a-fuse's
   lower slot, put a 5 A Micro2 fuse in the upper slot, and push the add-a-fuse into the fuse box.
4. **Run the power wire.** Join the 16 AWG wire to the add-a-fuse lead, and run it from the kick panel, under the door
   sill trim, to the same opening in the carpet as the USB cable.
5. **Connect the pigtail.** Join the power wire to the pigtail's center-positive lead. Ground the pigtail's negative
   lead under the bolt where the seat frame bolts to the floor pan. Plug the barrel into the Jetson.
6. **Check it.** Start the car: the Jetson powers up, and once JetLink is set up the comma's **JetLink Status** moves
   from *Connecting* to *Ready*. Tidy the cables so nothing is pinched by the seat rails, then refit the trim.

<!-- TODO: confirm the power-wire route. The fuse box is in the driver's side footwell, but the USB cable comes down
     the passenger side: does the power wire cross under the dash to the passenger kick panel, or run along the driver's
     sill and under the carpet to the passenger seat? -->

:::danger[Side curtain airbags]
Many Fords have a curtain airbag behind the headliner and the door pillar trim. Route the USB cable behind the airbag
and clip it along the existing wiring, never across the front of the airbag or where it would be trapped by the trim,
so the airbag can still deploy.
:::

To set up the Jetson's software, follow [JetLink's Jetson guide](https://github.com/zoompilot/jetlink/blob/main/docs/jetson.md),
then turn the link on in BluePilot (see [Turning on JetLink](#turning-on-jetlink)).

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

BluePilot makes an eGPU mount for Ford passenger seats, in two versions. Order either from the
[Ford eGPU mount order page](https://bluepilot.dev/chestnut-mount-order-page/) in the BluePilot store.

| Mount | Price | Holds |
|---|---|---|
| Chestnut mount | $90 | Chestnut, ready-to-drive kit or the dock-only (DIY) kit with your own GPU. The protective grill is oversized to cover most GPUs. |
| Jetson mount | $60 | Jetson Orin Nano Super in the Waveshare aluminum case (JETSON-ORIN-CASE-A) listed above. |

- It **snaps in under the passenger seat** and fits most Ford passenger seats: clips go into three square holes in the
  seat pan.
- It comes with a **stick-on shroud** that stops the passenger seat being lowered onto the eGPU, which could damage it
  in cars and smaller SUVs. The seat still slides forward and back. Trucks have more room under the seat.
- Lead time is up to one week. Outside the US, ask on the [BluePilot Discord](https://discord.gg/NvPz2SZdR) before you
  order.

:::caution[Check your seat first]
We haven't been able to inspect every year of every model. Before you order, look under your passenger seat and check
that all three square holes are there.
:::

![The underside of a Ford passenger seat, with the three square holes in the seat pan circled in red. The mount's clips go into these holes.](../../../assets/articles/external-gpus-for-openpilot/seat-pan-square-holes.jpg)

![The Chestnut mount under a Ford passenger seat, seen from the rear footwell. A black honeycomb grill covers the eGPU between the seat rails.](../../../assets/articles/external-gpus-for-openpilot/chestnut-mount-with-grill.jpg)

![The Jetson Orin Nano in its black Waveshare case, hanging from the BluePilot mount under a Ford passenger seat.](../../../assets/articles/external-gpus-for-openpilot/jetson-orin-nano-mount.jpg)

## Which one should I get?

- **The best fit for most car installs:** the Jetson Orin Nano Super, with the BluePilot Jetson mount. It's small and
  enclosed, works with the comma 3X and comma four, and costs about $530 to $620 all in. It takes an hour of setup and
  some fuse-box wiring.
- **You want the official comma option, and you have a comma four:** Chestnut ready to drive, with the BluePilot
  Chestnut mount, $989. It plugs in with no setup.
- **You already own an iPhone 15 Pro or newer Pro, or a USB-C iPad Air, Pro or mini:** try JetLink on it first. It costs
  little, and shows you what a big model does on your roads before you spend more.

Questions, or results to share? Post in the [BluePilot Discord](https://discord.gg/NvPz2SZdR).
