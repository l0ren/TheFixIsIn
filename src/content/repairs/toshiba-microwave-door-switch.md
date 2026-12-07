---
title: "Toshiba microwave turns on when the door opens: failed door interlock switches"
date: 2025-10-27
updated: 2026-03-01
device:
  make: "Toshiba"
  model: "Unknown"
  kind: "Microwave"
  type: Countertop microwave oven
  category: Appliances
failure:
  component: switch
  mode: wear-out
symptom: "Opening the door makes the microwave 'turn on' — the light and turntable motor run, but it doesn't heat. Later, the failed switch's button stayed recessed."
cause: "A stuck door interlock switch. Cheap replacement switches then failed within days or weeks: their contacts got hot and welded to the plastic inside."
fix: "Replace all three door interlock switches with genuine OEM parts. Note that the set is a mix of normally-open (NO) and normally-closed (NC) switches."
outcome: fixed
difficulty: moderate
cost: "About $60 for 3 of each OEM switch, shipping included (Amazon generics were cheaper but failed)"
parts:
  - "OEM door interlock switches — I ordered parts 17470000008424 and 17470000008423 from GenuineReplacementParts.com (double-check these numbers against your model)"
tools:
  - Screwdrivers (including security bits for the case, depending on model)
  - Multimeter with continuity mode
  - Needle-nose pliers
tags: [microwave, door switch, interlock switch, light stays on, turntable runs, motor runs with door open]
safety: "Unplug the microwave and wait before opening the case. The high-voltage capacitor inside a microwave can hold a dangerous charge even when unplugged. Learn how to safely discharge it before you touch anything near the magnetron circuit."
related: [youtube-microwave-turns-on-door-open]
---

## Diagnosis

When the door was opened, the microwave seemed to "turn on" — just the light and turntable motor, with no heating. That pointed at the door interlock switches. This video shows nearly the same problem (it's in the related links below).

**Lesson: watch the videos first.** I checked two of the three switches before finding that the *third* one was stuck. Cleaning it fixed the problem… for about a day.

## Round 2: generic replacements

The cleaned switch kept failing, so I bought replacement switches on Amazon and replaced all three. **Watch out:** the three switches are a combination of **normally-open (NO) and normally-closed (NC)** types. I didn't notice at first, so I took the microwave apart one extra time. As of 2025-10-30 it was working fine.

## Round 3: the cheap switches fail

By January 2026 the microwave had failed twice more because the Amazon switches failed. When I opened one of the failed switches up, **the contacts had gotten very hot and welded to the internal plastic** when the switch opened. The tell-tale symptom was that the **switch button stayed recessed**.

## Round 4: OEM parts

I ordered genuine parts from an appliance parts house (GenuineReplacementParts.com): 3 of each of parts **17470000008424** and **17470000008423**, $60 with shipping. Installed them in March 2026.

## Takeaways

- For safety-related parts that switch real current (like door interlocks), **genuine or reputable-brand parts are worth the extra cost**. Generic switches may not be rated for the load.
- Note which switch is NO and which is NC before removing anything. Take a photo.
- If the switch plunger stays pushed in, the switch has probably failed internally.
