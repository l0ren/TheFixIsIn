---
title: "Failing LED bulb (ceiling fan light) teardown"
date: 2024-08-13
device:
  make: "Unknown"
  model: "Unknown"
  kind: "LED bulb"
  type: LED light bulb from a ceiling fan light
  category: Electronics
failure:
  component: power-supply
  mode: unknown
symptom: "LED bulb from a ceiling fan light is malfunctioning."
cause: "The LEDs themselves test fine, so the driver circuit inside the bulb is the likely culprit."
fix: "Tested the LED strings directly with a bench supply: they all light. Driver investigation is still in progress."
outcome: ongoing
difficulty: advanced
tools:
  - Adjustable high-voltage bench power supply
tags: [LED bulb, flickering, driver, teardown, ceiling fan]
safety: "LED bulb drivers run at mains voltage and can hold a charge. Never test a bulb with its cover open while it's plugged in."
---

## What I found so far

I tested the LEDs with an adjustable bench supply (the Agilent E3612A I'd just repaired):

- The bulb has **4 parallel sets of 2 series strings**.
- **Each series string turns on at about 61V.**
- **All the LEDs work**, so the fault is most likely in the driver circuit.

Open question: if the bulb is nominally 120V, what does the driver look like? Rectifying 120V AC would give a much higher DC voltage than the strings need, so the driver must be doing more than simple rectification while keeping the power factor reasonable.

More notes to come.
