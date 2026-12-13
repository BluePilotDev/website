---
title: Red Lights, Traffic Jams and ADAS Limitations
description: "This is being reposted from the F150 forum so it is easier to locate: Reviving a topic from early in this thread about how ADAS systems handle coming up on…"
sidebar:
  label: Red lights, traffic jams and ADAS limits
  order: 6
lastUpdated: 2026-02-19T12:00:00Z
wp_url: https://bluepilot.dev/2026/02/19/red-lights-traffic-jams-and-adas-limitations/
---

**This is being reposted from the F150 forum so it is easier to locate:**

Reviving a topic from early in this thread about how ADAS systems handle coming up on stopped traffic. I was doing a lot of testing this morning and ran across one of those scenarios. I was doing 59mph in a 55 zone approaching a car that was completely stopped.

Let's first take a peek at the video:

<!-- VideoPress video 5WR3lPgB: to be replaced with a YouTube embed -->
<iframe class="bp-video" src="https://videopress.com/embed/5WR3lPgB?cover=1&preloadContent=metadata" title="Video" loading="lazy" allowfullscreen></iframe>

The truck didn't stop itself, I had to help it. This was utilizing OpenPilot longitudinal controls mixed with Ford Radar. I had previously stated that radar does a poor job of detecting stationary objects, I wondered if the data proved that out. Here's the charts:

![Four stacked charts over about 1.7 seconds: the acceleration command drops from 0 to about -3.5; vehicle speed falls from 26.5 to about 23 m/s; the lead vehicle distance jumps from 0 to about 105 m and then declines; and the lead's radar flag stays at 0 throughout.](../../../assets/articles/red-lights-traffic-jams-and-adas-limitations/image.png)

Notice the time span on the graph is 3 seconds. If you peek at your phone you miss the whole thing.

The top line is acceleration. At the very beginning it's zero because I'm at a constant speed. Once braking starts you see it go negative (slowing down).

Second line is speed (in meters per second)

Third line is what vision detected. it detects the lead briefly at 107 meters out at about 1.25 seconds into the graph, loses it for a few beats, then picks it back up. It takes 0.04 seconds from the time it detects a lead until the time it starts braking.

The bottom line is what radar picked up... absolutely nothing.

In this case vision picked up a lead at 107m out and started braking for it. OpenPilot braking is limited to regular braking and can't utilize the emergency braking system (safety rules), so it was unable to stop from 59-0 in 107 meters. Putting my foot on the brake gets full braking force and allows me to stop in time.

If this had been an emergency situation where say I blacked out due to low blood sugar, a vision based system would have had a low speed collision resulting in some soreness, but nothing major. The ford radar based system would have hit the car in front of me at 59 mph.

The reason I share this is to make sure everyone has the right expectations for these systems. They are considered Level 2 for a reason. They can't handle all situations and the driver has to be paying attention and ready to intervene, not just for unusual circumstances (like a deer darting across the road) but also for normal circumstances that call for more control than a L2 system can apply.

A vision based system should be able to avoid this completely, but right now we are hardware limited. We don't have enough computing power in a car to solve the model out to 300 or 500 meters. Teslas have the best vision system right now and they have a significant amount of computing power on board, equivalent to a gaming PC. Ford's system and the comma system are closer to cell phone's than gaming computers and they are much more limited on the distance out they can solve the model.

EDIT: To add to this topic, Ford's Automatic Emergency Braking (AEB) is vision based, but it does not engage until it deems it an emergency. The vision based system is not used as part of ACC, so when it AEB engages it will be extremly abrupt, and probably can't avoid a full collision at any speed over 45mph.
