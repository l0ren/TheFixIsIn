---
title: "Agilent E3612A bench power supply: recap, service bulletins and a blown-fuse scare"
date: 2024-08-13
device:
  make: "Agilent (HP / Keysight)"
  model: "E3612A"
  kind: "Bench power supply"
  type: Bench DC power supply (E3610A–E3615A family)
  category: Test equipment
failure:
  component: capacitor
  mode: aging
symptom: "Old supply due for a refresh; after replacing the electrolytic capacitors the 2A main fuse blew repeatedly, especially on the low-current / high-voltage range."
cause: "Self-inflicted: the main high-voltage filter capacitor was accidentally replaced with a 50V part meant for the low-voltage supply. With the correct cap back in, the supply worked on both ranges."
fix: "Replace the electrolytic capacitors, apply Agilent service bulletins E3610A-02 (larger 470µF C13) and E3610A-04 (remove C4 and C5), double-check every cap's voltage rating, then run the calibration procedure from the manual."
outcome: fixed
difficulty: advanced
parts:
  - "Electrolytic capacitor kit (Digikey) matching the original values"
  - "470µF capacitor for C13 (service bulletin E3610A-02)"
  - "2A main fuse (spares — you may blow a few)"
tools:
  - Soldering iron and desoldering tools
  - Digital multimeter (Fluke used for calibration)
  - Kill-a-Watt or similar plug-in power meter
tags: [capacitors, recap, service bulletin, fuse blowing, calibration, lab power supply, HP, Keysight]
safety: "This supply has a high-voltage DC rail (about 85–95V between TP2 and TP4) that decays very slowly after power is removed. Discharge and verify with a meter before touching anything."
related: [siliconvalleygarage-e361x-repair]
---

This supply belongs to the Agilent E3610A/E3611A/E3612A/E3614A/E3615A family, which share a lot of design. I worked from an excellent write-up on the Silicon Valley Garage blog (see the related link below).

## Summary of changes

| Item | Details |
| --- | --- |
| Service bulletin E3610A-02 | Replace C13 with a larger 470µF capacitor |
| Service bulletin E3610A-04 | Remove C4 and C5 to avoid possible oscillations |
| Recap | Replaced most electrolytic capacitors with new parts from Digikey |
| Calibration | Followed the calibration steps in the manual; display now matches the DMM closely |

## What happened

- **Recap:** Replaced most of the electrolytics. The large 1000µF C2 still read 900+µF, so it was fine. I forgot to order the 250V 100µF cap. None of the removed caps looked damaged.
- **First power-up:** Display came on showing 15V / 0A, and I measured 67V at the terminals. *That turned out to be measuring to earth ground, not across the output.* Then the display went off — **main 2A fuse blown.**
- **Second try:** New fuse, output turned all the way down. Test points looked good:
  - +12V OK
  - −12V at −11.93V
  - TP5 (5V) at 4.992V
  - Output tracked the display correctly.
  
  But the fuse blew again quickly, so there was an internal short somewhere.
- **Service bulletin work:** Removed C4 and C5, per the bulletin. With a new fuse I saw about 85V from TP2 to TP4 with the range switch out, and about 95V with it in. *Interesting detail: range switch S2A actually changes taps on the transformer.*
- **Partial success:** With the range switch out (0.5A range, lower voltage), the supply worked and I could adjust up to 80V with the DMM tracking closely. It drew 0.3–0.4A from the wall at no load.

## The real problem

**I had replaced the main high-voltage filter capacitor with a 50V part** — the value meant for the low-voltage supply. That's what was blowing the fuse (and could have ended much worse). I let it cool off, then put the correct capacitor back.

Retest:

- High-current range goes up to about 91V.
- Low-current range goes up to about 135V.
- Idle current from the wall dropped to only **0.1A**, which is much more reasonable.
- After adjusting R10 on the display board, the reading is quite accurate against a Fluke DMM.

## Calibration

Followed the calibration procedure in the manual. The changes were small, but now the display matches the DMM well.

## Bleeder resistor?

Some guides suggest adding a bleeder resistor across the high-voltage rail. **The manual indicates it's not recommended for the high-voltage model**, so I left it out.

## Lessons

- **Check every replacement capacitor's voltage rating against the slot before you power up.** Mixing up two parts with similar capacitance but different voltage ratings is easy when recapping a whole board.
- When a reading looks crazy, check what you're measuring against (output terminals vs. earth).
- A plug-in power meter is a great sanity check: high idle current points to something drawing power it shouldn't.
