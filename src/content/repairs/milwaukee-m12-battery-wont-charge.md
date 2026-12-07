---
title: "Milwaukee M12 battery won't charge (red and green LEDs blinking)"
date: 2025-02-13
device:
  make: "Milwaukee"
  model: "M12 battery pack"
  kind: "Cordless tool battery"
  type: 12V lithium-ion power tool battery (3 × 18650 cells)
  category: Batteries
failure:
  component: battery
  mode: aging
symptom: "The charger blinks both its red and green LEDs and refuses to charge the pack."
cause: "Cells badly out of balance. The pack monitors each cell through sense leads, and when the cells drift too far apart the charger refuses to charge. In one pack, one cell was truly dead."
fix: "Open the pack and bring the low cells up individually with a current-limited bench supply until they're balanced with the rest. That revived one pack. The other pack had one cell that wouldn't hold a charge, so it needs a cell replacement or recycling."
outcome: partial
difficulty: advanced
tools:
  - Bench power supply with current limiting (constant-current / constant-voltage)
  - Multimeter
  - Plastic pry tool or small flat screwdriver
tags: [lithium ion, 18650, cell balancing, battery won't charge, blinking red green, M12, power tool battery]
safety: "Charging individual lithium-ion cells by hand is risky. Use a current-limited supply, never exceed 4.2V per cell, don't leave cells unattended, and work on a non-flammable surface. A cell that was drained to near 0V can be internally damaged and unsafe to recharge. If a cell gets hot, swells or won't hold voltage, stop and recycle it."
related: [youtube-m12-battery-revive]
---

## Background

A popular video (in the related links below) shows someone connecting a good battery to a dead one, after which the dead one charges again. I wanted to understand *why* that works, so I opened the pack up.

## How these packs work

- The pack has **sense leads on each cell for balance monitoring**, with large series resistors.
- **When the cells get out of balance, the charger refuses to charge.**
- To get inside, pop the tabs on the red plastic case to reach the cells.

## Pack 1: two cells near zero

Two cells were close to 0V and one was at 4V. The two low cells were also out of balance with each other (about 1.5V and 2.2V).

Charging log for the two low cells (bench supply):

| Time | Cell 1 | Cell 2 | Notes |
| --- | --- | --- | --- |
| 10:54 | ~1.5V | ~2.2V | Start at 0.5A |
| — | 1.6V | 2.9V | Bumped to 0.7A (roughly half of a typical 2500mAh cell's 0.5C rate) |
| 11:12 | 2.3V | 3.4V | Cells slightly warm |
| 11:22 | 2.5V | 3.7V | |
| 11:32 | 2.3V | 3.8V | Why did cell 1 *drop*? |
| 11:53 | 2.55V | 3.92V | Third cell at 4.24V |
| 12:50 | 2.6V | ~4.0V | Switched to charging cell 1 only |
| 13:00 | 1.7V | — | Cell 1 is losing charge on its own — probably dead |

Interestingly, in the charger the pack now showed solid red (charging), but it eventually errored out with cell 1 under 0.2V. I tried charging that cell again at 500mA: it went from 1.0V at 13:37 to only **1.23V by 15:15**. **Cell 1 is dead.** This pack needs a cell replacement or should be recycled.

## Pack 2: charges, but slightly imbalanced

This one charged, but the cells were at 3.85V, 3.95V and 4.1V.

1. Charged cells 1 and 2 together for a while → 3.95V, 4.1V, 4.1V.
2. Charged just cell 1, with a 4.1V limit.
3. The cells ended up close: **4.08V, 4.05V, 4.11V**. Pack balanced.

## Takeaways

- The blinking red/green fault usually means a cell imbalance or a very low cell, **not** a dead charger.
- Topping up the low cell(s) can bring a pack back. If a cell keeps dropping voltage after charging, it's damaged. Stop and recycle it.
- The "connect a good battery" trick works by pushing current into the low cells. Treat it with the same caution: it's uncontrolled current into a deeply discharged lithium cell.
