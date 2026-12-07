---
title: "Frigidaire PLGFZ390ECB: replacing a discontinued oven control board (316418701) with 5304509231"
date: 2021-09-13
device:
  make: "Frigidaire"
  model: "PLGFZ390ECB"
  kind: "Gas range"
  type: Gas range with electronic oven control (convection, self-clean)
  category: Appliances
failure:
  component: control-board
  mode: unknown
symptom: "The oven's main electronic control board failed, and the replacement part (316418701) is discontinued, which leaves the oven 'unfixable' by the official route."
cause: "Failed control board. The newer replacement board does the same job, but Frigidaire rearranged the pins on its 15-pin harness connector."
fix: "Buy the current Frigidaire 5304509231 board (about $120), move the wires in the 15-pin connector to match the new board's pinout (table below), cap off one unused wire, and install it. The oven works again."
outcome: fixed
difficulty: advanced
cost: "About $120 for the board (2021)"
parts:
  - "Frigidaire 5304509231 oven control board"
tools:
  - Nut driver / screwdrivers
  - Connector pin extraction tool or a small pick
  - Wire labels or masking tape
  - Electrical tape or a wire nut to insulate the unused wire
  - Multimeter
tags: [oven control board, ERC, EOC, discontinued part, wiring harness, pinout, re-pin connector, 316418701, 5304509231, GLGF388DSB, GLGF388DBF, GLGF388ABA, GLGF388DQC, Electrolux, gas range]
safety: "Unplug the range and turn off the gas before working on it. Moving a wire to the wrong pin can power the wrong circuit, including the gas igniters and valve. Check every wire against both boards' wiring diagrams before you power up, and stay with the oven for its first runs."
---

This gas range was bought in 2003. In 2021 its main control board failed. By then **Frigidaire had discontinued the replacement board, 316418701**, and I couldn't find any old stock.

![Parts listing showing the original 316418701 board as no longer available](./images/frigidaire-plgfz390ecb/05-old-board-discontinued.jpg)
*The original board: "No longer available."*

After some sleuthing, it looked like Frigidaire had simply **rearranged the wiring harness pinout** at some point in the 2010s, which made older ranges like this one effectively unsupported. The board electronics are close enough that a current board works once the wires in the connector are moved to their new positions. So I bought a new board, moved the wires, installed it, and the oven works again.

> **The same original board (316418701) is used in other Frigidaire gas ranges with the same pinout**, including **GLGF388DSB, GLGF388DBF, GLGF388ABA and GLGF388DQC**. This approach should apply to them too, but check your own wiring diagram first.

## The replacement board

I bought a **Frigidaire 5304509231** [from Amazon](https://www.amazon.com/Frigidaire-5304509231-Oven-Control-Board/dp/B07B3LSFHF) in September 2021 for about $120. Here's the [list of gas ranges it officially fits](https://www.searspartsdirect.com/product/954w1ml06m-0022-628/id-5304509231).

Both boards use a 15-pin connector, but the functions are on different pins:

![Wiring diagram of the original 316418701 board's 15-pin P5 connector](./images/frigidaire-plgfz390ecb/01-old-board-316418701-connections.jpg)
*Original board (316418701): the connector diagram from the service sheet inside the oven.*

![Wiring diagram of the 5304509231 board's 15-pin connector](./images/frigidaire-plgfz390ecb/02-new-board-5304509231-connections.jpg)
*Replacement board (5304509231): connector diagram from Frigidaire's wiring diagram 316905081.*

## Re-pinning table

For each wire in the harness, find its position on the **old** board's connector and move it to the **new** pin.

| Old pin (316418701) | Function | Wire color | New pin (5304509231) |
| --- | --- | --- | --- |
| 1 | Line 1 (L1) | Black | **4** |
| 2 | Broil igniter | Blue | 2 (no change) |
| 3 | Bake igniter | Yellow | **1** |
| 4 | Oven light | Brown | **8** |
| 5 | Neutral | White | 5 (no change) |
| 6 | Door lock motor (MDL) | Gray | 6 (no change) |
| 7 | Convection fan motor | Purple | **3** |
| 8 | Oven light / L1? | Black | **Not used. Remove and insulate.** |
| 9 | (not connected) | — | — |
| 10 | Door switch COM | Gray | **9** (lock & light switch) |
| 11 | Lock switch COM | Orange | **10** (lock switch MDL) |
| 12 | Door switch N/O | Pink | **11** (door switch) |
| 13 | (not connected) | — | — |
| 14 | Temperature probe | Purple | **12** |
| 15 | Temperature probe | Purple | **13** |

Pins 14 and 15 are empty on the new board, and pin 7 is not connected.

![The 15-pin harness connector](./images/frigidaire-plgfz390ecb/03-harness-connector.jpg)

![Harness wires tagged with numbers while re-pinning](./images/frigidaire-plgfz390ecb/04-harness-tagged-wires.jpg)
*Tagging the wires during the re-pinning.*

## Steps

1. Unplug the range and turn off the gas.
2. Remove the control panel to get at the board, then **photograph the connector** before touching anything.
3. **Label every wire** with its old pin number.
4. Release each pin from the connector housing (a small pick or pin tool pushes in the locking tab) and move it to its new position from the table.
5. Insulate the unused black wire from old pin 8 so it can't touch anything.
6. Double-check every position against the new board's wiring diagram, then install the board and reconnect.
7. Power up and test bake, broil, the convection fan, the light and the door lock, and watch the oven closely on its first runs.

## Other boards I looked at

If you're hunting for a substitute too, here's what I found while researching. These notes may save you some time:

| Part | Range type | Notes |
| --- | --- | --- |
| **316418701** | Gas | Original board. Discontinued. |
| **5304509231** | Gas | **Used this one.** Same 15-pin connector, rearranged pinout. Re-pin per the table above. |
| 316557211 | Gas | Has a 15-pin connector, but the pinout isn't remotely similar and the power connections differ. Not a good match. ([fits](https://www.searspartsdirect.com/product/1sz2b9nfm9-0022-628/id-316557211)) |
| 5304508924 | Gas | Closer schematic-wise, possibly with a different front overlay. ([part page](https://www.frigidaireapplianceparts.com/PartDetail/Oven-Control-Board/5304508924/4583429)) Not tried. |
| 316630001 | Gas | Couldn't find a wiring diagram. ([fits](https://www.searspartsdirect.com/product/5spy0wh9nf-0022-628/id-316630001)) |
| 316557230 | Gas (Kenmore) | Couldn't find a schematic. |
| 316650003 | Gas | Not evaluated. |
| 316557118 | Electric | Electric-range board. You can tell by the press-fit lugs on the side. |
| 316207529 | Electric | Electric-range board. |
| 316630004 | Electric | Electric-range board. |
| 5304510064 | Electric | Electric-range board. |

**Tip:** electric-range boards have press-fit power lugs on the side, so you can quickly rule them out for a gas range.

This oven also gets regular igniter replacements. See [the igniter repair](../frigidaire-plgfz390ecb-oven-igniter/).
