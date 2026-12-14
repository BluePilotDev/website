---
title: The BluePilot Torque Interceptor Safety Overview
description: How we think about safety for the Torque Interceptor In an earlier post walked through how Ford’s lateral controls work and why they’re such a challenge for…
sidebar:
  label: Safety overview
  order: 3
lastUpdated: 2026-10-27T12:00:00Z
wp_url: https://bluepilot.dev/2026/10/27/the-bluepilot-torque-interceptor-safety-overview/
---

## How we think about safety for the Torque Interceptor

In an earlier post walked through how Ford's lateral controls work and why they're such a challenge for openpilot. The short version is that Ford puts the lateral planner inside the power steering rack, so we can't steer the car directly the way openpilot does on a Toyota or a Honda — we have to feed the rack a signal it already understands and let it do the steering. On the newest Fords, even that got harder. Starting in 2023 Ford added authenticated messaging to the driver-assist and chassis modules (Ford calls it TRON; the generic name is Secure Onboard Communication). On one of those vehicles we can still read every message on the bus, but we can't write any messages a module will accept, because we can't sign it. The CAN path we'd used for years to ask the power steering for a little assist is simply closed.

So we went underneath it. Below the encrypted network, the steering torque sensor talks to the Power Steering Control Module (PSCM) over a plain digital signal called SENT. That wire isn't encrypted — it's a sensor wire. The Torque Interceptor (TI) sits inline on it, reads the real torque the driver is putting into the wheel, adds a small bounded offset when openpilot asks for one, and passes the result along to the PSCM. The PSCM then does exactly what it always does: decide how much assist to apply. We aren't defeating a safety system or sneaking past one. We're adding a small bias to one of its inputs.

That sentence probably makes a cautious person nervous, and it should. A device that can nudge your steering deserves a real safety argument, not a disclaimer. This post is that argument, written as plainly as we can manage, including the parts that aren't flattering.

## comma's warning, which we agree with

We aren't the first to point out that a torque interceptor is a serious thing to build. comma — the company behind the openpilot hardware all of this runs on — has been consistent and public about it. Any time someone brings up a torque interceptor, they point to their post, [Safer control of steering](https://blog.comma.ai/safer-control-of-steering/), which says plainly that the electric power steering motor can apply more torque than a person can resist, that spoofing the torque sensor "can be done safely but is hard," and that they don't feel comfortable doing it themselves. Their community goes a step further: the official Discord has a dedicated #torque-interceptor channel, which carries the description (as of October 27, 2026) "There are safe ways to build torque interceptors. There's also ways to make them quickly without a care for safety, this channel is for talking about how to build them the right way."

We take both at face value. They're right that it's hard, right that most of the fast ways to do it are reckless, and right that a part which isn't acceptable inside an EPS module isn't acceptable inside an interceptor either. This whole project is our attempt at "the right way" — not a weekend spoofer, but a device with a bounded worst case, a measured safety argument, and a safety case we'll open up for exactly the kind of scrutiny comma is asking for.

## The one goal everything else serves

If you take away only one thing, take this: the worst thing any failure of this device can do is take away power steering assist.

That's the design goal, and it's deliberately stated as a consequence rather than a probability. We're not promising a particular failure is unlikely — we're bounding what happens when something does fail. If a chip browns out, a wire falls off, the firmware hangs, a connector corrodes, or the link to openpilot drops mid-corner, we want the vehicle to end up in the same place every time: the driver steering the vehicle.

Losing assist is not pleasant. The wheel gets heavy, and it gets heaviest at parking speed. But every driver has a path through it, it's the state the car already falls into for all sorts of ordinary faults that have nothing to do with us, and — this is the part that matters — it is not a loss-of-control event. You keep steering. The failure we refuse to allow is the other one: the steering quietly pulling somewhere you didn't ask it to go. Everything downstream in the design exists to make sure faults land in the first bucket and are engineered out of the second.

## These risks aren't new — they already live in your steering rack

It's easy to treat "a device that can influence steering" as a brand-new kind of hazard. It isn't. Every electric power steering system on the road already contains the hazard we care about, because the assist motor is strong enough to turn the wheel against you and it decides how hard to push from a torque-sensor reading.

The clearest example happens to be a Ford one. In 2024 Ford recalled 2022–2023 Mustangs (NHTSA campaign 24V-493, Ford reference 24S44) because the secondary digital torque sensor had been calibrated with inverted polarity. If the primary sensor dropped out, the backup channel handed the PSCM a reading that was internally consistent but wrong, and the power steering responded with unintended assist — steering-wheel oscillation, no warning to the driver. The remedy was a PSCM software update.

That recall is worth sitting with, because it describes the exact failure our whole analysis is built around. A production Ford, no aftermarket hardware anywhere near it, produced unintended steering from a torque-sensor fault that looked perfectly plausible to the module's cross-check. That is the same signal our device operates on, and the same failure an insufficiently designed torque interceptor could introduce. The hazard doesn't appear because we added a box; it's already resident in the rack, and the manufacturer has to engineer against it too. Our job isn't to invent a new category of risk — it's to avoid adding to one that's already there, and to be measurably honest about whether we have.

## Why SENT turns out to be a gift

We got lucky in one respect: the signal we're intercepting is digital.

Older torque sensors used an analog or PWM-style signal, where the value lives in a voltage level or a duty cycle. With that kind of signal a lot of plain hardware trouble — a resistor drifting with age, a connection going marginal, a little corrosion changing an impedance — nudges the reading by some amount while still looking like a legitimate value. Plausible-but-wrong is the dangerous case, and an analog signal produces it readily.

SENT doesn't work that way. It's a little digital packet: a sync pulse, the torque value, a CRC checksum, and timing that has to fall inside nanosecond-scale windows, over and over, thousands of times a second. The PSCM checks all of it. When something breaks at the hardware level the overwhelmingly likely result is a packet that's detectably broken — a bad checksum, a pulse in the wrong place, a frame that never shows up — not a packet that's quietly off by a bit. A broken frame gets discarded, and a steering system that stops receiving valid torque frames falls back to loss of assist. The encoding itself herds hardware faults toward the safe outcome. We didn't build that advantage; we inherited it, and we lean on it hard.

It is not a free pass. A value that's coherent, in range, and simply wrong still sails through — which is, again, precisely the Mustang case — and most of the rest of our work is about bounding that one residual. But starting from a signal that already fails safe under hardware faults is a much better starting line than starting from an analog one.

## What we measured before trusting any of it

We didn't want to design against a datasheet's account of how the PSCM polices its sensor. So we bought a bench PSCM and a steering rack, wired them up, and injected faults of every kind we could think of while watching what the module actually did — bad checksums, missing frames, drifting timing, frozen values, mismatched channels. The exercise paid for itself immediately: it caught two assumptions we'd been carrying that turned out to be wrong, and fixing them made the safety case both more honest and, as it happened, more robust. We would much rather learn that on a bench than discover it inside a published claim. What the PSCM catches, what it tolerates, and the one thing it doesn't bother to check are now measured facts the analysis stands on, instead of educated guesses.

## The difference between ASIL-D compliant and ASIL-D Certified

ISO 26262 is the automotive functional-safety standard, and ASIL D is its most demanding level — the one a steering system is normally expected to meet. Usefully, the standard defines hardware metrics you can actually compute: how likely a single fault is to cause a hazard and slip by undetected, how likely a latent fault is to sit hidden until a second one catches up with it, and the overall rate of dangerous random failures. Those are objective arithmetic, and we built the device to hit the ASIL-D targets.

The architecture uses a pattern the standard explicitly allows, called decomposition. Rather than one channel certified to the very top level, we run two independent channels each engineered to a lower level and arranged so a fault in one is caught by the other. That's four microcontrollers — one per torque wire, two to a channel — split into two domains that are galvanically isolated from each other, each referenced to the sensor's own ground. On top of the channels sits our own independent monitor, a per-channel clamp that bounds how large an offset can ever physically become, and a cross-channel comparison that confirms each channel is emitting what it was told to emit.

Measured against the ASIL-D hardware targets, our FMEDA — failure mode, effects and diagnostic analysis — works out to:

-   SPFM 99.965 % (target ≥ 99 %)
-   LFM 99.729 % (target ≥ 90 %)
-   PMHF 0.403 FIT (target < 10 FIT)

One honest caveat has to travel with that PMHF figure, so here it is right beside it. 0.403 FIT means fewer than one dangerous *random hardware* failure per two billion hours, and it's easy to read that as "this device basically can't fail dangerously." That is not what the number says. PMHF counts random hardware faults only. The dominant risk in a device like this is systematic — a software bug that computes the wrong offset and hands it to four perfectly healthy channels has no failure rate at all; it's wrong on the first unit and every unit after it. The metric tells you the hardware architecture isn't the limiting factor. It does not tell you the device is safe. The limiting factor is the discipline of the design and the software, which is exactly why we'll be publishing the requirements and the safety-critical source and asking people to go looking for holes in them.

And here's the part we most want to be straight about, because it's the easiest place in the world to mislead someone: we are not certified, and we will never claim to be.

An independent ISO 26262 assessment was quoted to us at $50,000 to $150,000. At the volume this product will ship, that's hundreds to over a thousand dollars per unit for the paperwork alone, which simply makes the product economically unfeasible. Certification is a cost you amortize over volume, not an engineering problem you can design your way out of — it doesn't get cheaper by building a better device, only by selling more of them. So we made a deliberate choice: build a designed-to-meet product with an open safety case, and describe it in exactly those words. Concretely, the way we intend to state it in public:

-   We say the device is "designed in accordance with ISO 26262" and that it "meets the ASIL-D hardware architectural metric targets per our published FMEDA."
-   We say the safety architecture "uses ASIL decomposition (D → B(D) + B(D)) across two independent channels."
-   We will never say "ASIL-D certified," "ASIL-D compliant," "safety-rated," or "ASIL-D device." Compliance and certification carry an independent assessment and a confirmation regime that we have not done.
-   And we say plainly, everywhere the subject comes up, that no independent functional safety assessment has been performed.

If that reads as unusually fussy, it's because the distinction is real and it matters. In the process-control world it's completely routine to ship equipment "designed in accordance with IEC 61508" or "suitable for SIL 2 use" on the strength of an in-house or consultant FMEDA, with no TÜV certificate anywhere in sight. The standard is voluntary; the certificate is a product you buy. We're doing the engineering that certification would check — we're just not buying the check, and the honest move is to say so out loud instead of letting "designed to meet" quietly slide into "certified" on a product page.

## Using the chip makers' own safety work, honestly

Modern automotive microcontrollers ship with functional-safety support behind them: detailed FMEDA data for the part, a safety manual that spells out how to use it safely, and diagnostic software libraries that run continuous self-tests on the silicon. We picked microcontrollers that have all of this available, and we are paying for those packages for the microcontrollers we use.

The reason is simple. It lets us account for each chip's own failure modes using the manufacturer's measured data instead of our estimates, and run the vendor's own self-tests on the hardware. It makes our analysis of their part as accurate as it can be.

What it does not do, and we're careful here, is make our product certified. The chip's safety characterization belongs to the chip maker; the device's safety case belongs to us. "Built on safety-qualified silicon" is both true and useful. "Therefore our device is certified" is false, and we won't word anything in a way that invites that leap.

## What we'll publish, and where the one wall is

The safety case will be open. The concept, the requirements, the FMEDA — built entirely on public data, with the script, so anyone can rerun the arithmetic — the dependent-failure analysis, and the safety-critical source code, which is the clamp, the monitor, the cross-channel comparison, the arming logic and the fail-safe paths, will all be published so people can check our work. We use NDA'd vendor data only as a private cross-check, never as the published foundation. While the openpilot project is open-source, our complete project is not. As a small hobbyist organization, we will have invested tens of thousands of dollars in this project, which we will need to recover. Any firmware and design aspects that are not safety-critical will remain proprietary.

The timing is deliberate. We'll publish once we've validated the prototype units and completed in-vehicle testing — so that what goes out describes a device we've actually proven on the bench and in a truck, not a design that only exists on paper. Publishing a safety case for a device we hadn't finished testing would be its own kind of dishonesty.

The one real wall around that openness is the NDAs with our chip suppliers. Some of what we know about the parts, we know under NDA and can't republish. We'll publish as much of the safety-related material as those agreements allow, and where an NDA forces us to keep something back, we'll say that's the reason rather than leave a silent gap.

## The limits, up front

A safety post that only lists strengths isn't a safety post. So, the honest boundaries:

-   No independent assessment. Worth repeating because it's the single most important thing to know. References to ASIL D describe our design target and our computed hardware metrics, not a certified status.
-   The hardware metrics cover random hardware failures only. They do not bound systematic faults — design or software errors. Those are held in check by the development discipline, the independent monitor, the use of different chip vendors across the two channels, and open review, not by a FIT number.
-   The device commands a bounded offset, and that bound *is* the safety argument. We derived the maximum offset from measured data on a real F-150 (and will also test Mach-E, Escape, Maverick, Explorer, etc as we develop harnesses for those vehicles). The relationship between injected torque and lateral acceleration, read straight off the truck's own CAN bus, and set it well inside what a driver can override and well inside the ISO lane-keeping envelope. If that bound is wrong, the argument is wrong, which is exactly why it's measured and not guessed.
-   It has an operating envelope. Tight-geometry maneuvers like roundabouts ask for more steering than the safe envelope allows, so they're out of scope; the system hands back or slows rather than being sized for the outlier. We'd rather name the limit than stretch the clamp to paper over it.

## Where that leaves us

We're building a device that can touch your steering. The responsible way to do that, is to bound the worst case to something a driver can survive, to lean on a signal format that already fails safe, to design to the same hardware numbers a certified steering system would have to meet, to be exact about the gap between "designed to meet" and "certified," and then to hand the whole safety case to the community to scruitinize.

None of that makes a steering device risk-free, and we won't pretend otherwise. What it does is make the risk bounded, stated, and checkable — which is a good deal more than you usually get, and exactly what we'd want to see from somebody else's device before it went anywhere near our own vehicle. The full safety case — concept, requirements, FMEDA with its reproducible script, and the safety-critical source — will be published for review once the prototype is validated and in-vehicle testing is done. When it's out, if you find a hole in it, that's the point. Tell us.

## Open Discussion

We are adding a comments section below to facilitate the discussion on the topic of safety. You must register for a wordpress account to post (you can tie the login to google, apple, github, or create from scratch). To avoid spam, your first post must be approved by a moderator. Feel free to challenge and disagree, but name calling and personal attacks will not be tolerated.

> **Required disclosure. The target device has not undergone independent functional safety assessment. References to ASIL D describe the design target and the computed hardware architectural metrics, not a certified status. The hardware metrics address random hardware failures only and do not bound systematic (design or software) faults.**
