---
title: "Tapo P125M smart plug clicks on and off: swollen power-supply capacitor"
date: 2026-12-06
device:
  make: "Tapo (TP-Link)"
  model: "P125M"
  kind: "Smart plug"
  type: Matter / Wi-Fi smart plug (15A)
  category: Smart home
failure:
  component: capacitor
  mode: aging
symptom: "The plug keeps clicking its relay on and off, and the orange and blue status lights cycle. It no longer works as a smart plug."
cause: "A swollen 470µF 10V electrolytic capacitor in the plug's internal power supply, after about 3 years of use."
fix: "Open the plug (Torx T6 screw plus a few snap clips), desolder the two AC prongs to free the circuit board, and replace the swollen 470µF 10V capacitor with a new one of the same rating."
outcome: fixed
difficulty: moderate
cost: "Pennies: one capacitor from an assortment kit"
parts:
  - "470µF 10V electrolytic capacitor (same voltage rating or higher, and it must fit in the case)"
tools:
  - Torx T6 driver
  - Small flathead screwdriver or pry tool
  - Soldering iron
  - Desoldering braid or pump
tags: [smart plug, smart outlet, relay clicking, lights cycling, boot loop, capacitor, swollen capacitor, Matter, TP-Link, Kasa]
safety: "Only work on the plug when it's unplugged, and never power it up with the case open. It runs directly on mains voltage."
---

I bought this plug on Amazon in fall 2023, and it failed after about 3 years. It just **clicked on and off while the orange and blue lights cycled**.

That pattern usually means the internal power supply can't hold up once the relay and Wi-Fi draw current. The plug starts up, the voltage sags, and it resets, over and over. That made me suspect the power supply, and opening the plug confirmed it: **one 470µF electrolytic capacitor was visibly swollen.** I replaced it with a capacitor of the same value and 10V rating from an [assortment kit](https://www.amazon.com/dp/B086VLGRR2), and the plug works normally again.

![The swollen capacitor: its top is domed instead of flat](./images/tapo-p125m/03-swollen-capacitor.jpg)
*The culprit. A healthy capacitor has a flat top. This one is domed.*

## Repair steps

### 1. Remove the screw

There's one small **Torx T6** screw on the back of the plug. Take it out.

### 2. Unsnap the housing

With a small flathead screwdriver, gently pry at the seam above the screw until that side unsnaps from the front shell. Turn the plug 180° and do the same on the other side. The front cover then comes away from the back half, which holds the prongs and the circuit board.

![The plug with its front cover removed](./images/tapo-p125m/01-opened.jpg)

![Inside the plug: power-supply components and the relay](./images/tapo-p125m/02-inside.jpg)

### 3. Free the circuit board

**Desolder the two AC prongs** from the board, then lift the board out of the housing.

![Desoldering the prong connections with braid](./images/tapo-p125m/05-desoldering-prongs.jpg)

![The board out of the housing, with the prongs left in the back shell](./images/tapo-p125m/04-board-removed.jpg)

### 4. Replace the capacitor

**Note the capacitor's polarity before you remove it.** The stripe on the side marks the negative lead. Desolder the swollen capacitor and solder the new one in the same orientation.

![The old swollen capacitor (blue) next to the new 470µF 10V replacement (green)](./images/tapo-p125m/06-old-vs-new-capacitor.jpg)
*Old (top) and new (bottom). Both are 470µF 10V.*

### 5. Reassemble

Solder the prongs back to the board, snap the housing together, and put the T6 screw back in.

![The repaired plug, reassembled, with the failed capacitor](./images/tapo-p125m/07-reassembled.jpg)
*Back in service.*

## Tips

- If your smart plug **clicks repeatedly or keeps rebooting**, the power supply is the first place to look. Many smart plugs and other small gadgets fail this way.
- A capacitor assortment kit is worth having on hand. It covers most small-gadget repairs like this one.
- Check that the new capacitor is the same height (or shorter) so the case still closes.
