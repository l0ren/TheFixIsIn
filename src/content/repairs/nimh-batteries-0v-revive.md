---
title: "Reviving NiMH rechargeable batteries that read 0V"
date: 2024-09-25
device:
  make: "Generic"
  model: "Various"
  kind: "Rechargeable batteries (NiMH)"
  type: NiMH rechargeable AA/AAA batteries
  category: Batteries
failure:
  component: battery
  mode: wear-out
symptom: "Three NiMH rechargeable batteries read 0V and won't charge."
cause: "Batteries discharged so deeply that smart chargers don't recognize them as batteries anymore."
fix: "Give each cell a brief higher-current 'jump start' to bring it back to about 0.9–1.2V, then charge it normally. The cells then charged in an EBL charger, though a Panasonic charger still wouldn't take them."
outcome: partial
difficulty: easy
tools:
  - Bench power supply (or a charger with a recovery mode)
  - Multimeter
tags: [NiMH, AA, AAA, rechargeable, 0V, dead battery, won't charge, Eneloop]
safety: "Keep the jump-start brief and watch for heat. A cell that gets hot or leaks should be recycled."
related: [ebl-revive-nimh]
---

I followed an article from EBL on reviving NiMH cells (in the related links below).

## What I saw

- Each battery briefly drew **over 3A**, then quickly dropped to **under 20mA**.
- Afterward the batteries read **0.9–1.2V**.
- After that they **seemed to charge in the smaller EBL charger**, but the **Panasonic charger still didn't seem to charge them**.

## Notes

Many smart chargers check the cell voltage first and refuse anything below a threshold, to avoid charging a shorted cell. Bringing the cell back above that threshold lets a normal charger take over. Whether the cell keeps its full capacity afterward is another question. Run a few full cycles and see how long it lasts.
