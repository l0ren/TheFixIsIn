---
title: "M-Audio AV40 speakers: buzzing and one quiet channel"
date: 2023-12-19
updated: 2025-10-16
device:
  make: "M-Audio"
  model: "AV40 (Studiophile AV 40)"
  kind: "Powered speakers"
  type: Powered desktop / studio monitor speakers
  category: Electronics
failure:
  component: capacitor
  mode: aging
symptom: "Loud hum/buzz, and one channel very quiet or completely silent while the other speaker sounds normal."
cause: "Dried-out electrolytic capacitors on the amplifier board — the main filter caps (buzz) and the small 22µF coupling caps C13 and C14 (low or no volume)."
fix: "Replace the big filter capacitors to cure the buzz, then replace C13 and C14 (22µF) to restore volume. Both fixed sets now play loud and clean."
outcome: fixed
difficulty: moderate
cost: "Under $10 in capacitors"
parts:
  - "Main filter capacitors (match original µF, equal or higher voltage)"
  - "2 × 22µF electrolytic for C13/C14 (25V original; 50V used in the second repair)"
  - "220µF 25V electrolytic (second set had one visibly failed near the board edge)"
tools:
  - Soldering iron
  - Desoldering pump or braid
  - Capacitance meter / DMM with capacitance mode
tags: [capacitors, recap, audio, amplifier, hum, buzz, low volume, no sound]
---

I've repaired two pairs of these. The good news: it's the same handful of capacitors both times, so this is a very fixable speaker.

## Set 1 (December 2023): buzz plus one quiet channel

1. **Replaced the big filter caps.** That fixed the buzz, but one channel was still quiet.
2. Forum posts pointed at the other electrolytics, so I pulled and measured them out of circuit:
   - **C13** — measured way low. Replaced.
   - **C14** — 22µF 25V, measured only **6µF** after removal. Replaced.
3. Retest: **works great — good loud sound in both channels.**

While I was in there I checked a few others to see whether they had degraded too:

- **C34 / C35** (2.2µF 50V) — still measured 2.2µF, fine.
- **C31** — same story, no degradation.

My guess is the lower half of the board doesn't run as hot, so those caps age more slowly. Put it all back together; everything good.

## Set 2 (October 2025): no buzz, but no volume from the powered speaker

The passive (remote) speaker sounded normal; the powered one had almost nothing.

1. Replaced a **clearly failed 220µF 25V cap** near the edge of the board — it measured about **1µF**. Retest: still no volume.
2. Went straight for **C13 and C14**, which fixed the first set. They measured **1µF and 5µF** (should be 22µF). Replaced them with new 22µF 50V parts.
3. Fixed — very loud from the powered speaker again.

## Tips

- If you only have time to replace two parts, **start with C13 and C14**. On both of my sets they were the cause of the low volume.
- Measure capacitors *out of circuit*; in-circuit readings can be misleading.
- Using a higher voltage rating than the original is fine (and usually more durable) as long as the capacitance matches and it physically fits.
