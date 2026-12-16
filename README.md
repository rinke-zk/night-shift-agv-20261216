# NIGHT SHIFT — AGV Warehouse Spot the Difference

A spot-the-difference game set on the night shift of an AGV smart
warehouse. Two pictures sit side by side — **ORIGINAL** and **WITH 10
DIFFERENCES** — and every change has to be found before the shift bell.

![Level 1 — Inbound Dock](screenshots/1-level1.jpg)
![Level 2 — Picking Aisle](screenshots/2-level2.jpg)
![Level 3 — Charging Bay](screenshots/3-level3.jpg)

## The game

Three hand-drawn vector scenes, ten differences each, thirty in total:

| Level | Scene | What changes |
| --- | --- | --- |
| 1 | **Inbound Dock** | flipped dock sign, a vanished carton, a missing cone, lamps, beacons, clock hands, barcode stripes, a reversed floor arrow… |
| 2 | **Picking Aisle** | aisle sign A3→A8, a robot gripper that dropped its parcel, scanner arch status, bin colours, status-board digits… |
| 3 | **Charging Bay** | sign bolt turned into a moon, a pulled charging plug, a missing tool cart, fan blades, battery meters… |

Differences are layered — three obvious (objects gone, signs flipped),
four medium (recolours, status lights) and three fine-detail (clock
hands, label stripes, digits) — and spread across the corners and the
centre. Every change is readable by shape or brightness, not hue alone.
Both panels are rendered by the same scene painter; the right panel only
flips the ten answer-key switches, so everything else is geometrically
identical.

## Systems

- Start screen, level-clear screen and a final shift report with a
  per-level score table and an S/A/B/C grade
- Per-level countdown with a progress bar, low-time warning colours,
  blinking clock and tick sounds in the last ten seconds
- Scoring: +100 per find, combo streak bonus (+20 per combo step),
  remaining-time bonus at level end
- Wrong click: −5 seconds, combo reset, panel shake and a red ✗ mark
- Three hints per level (−10 seconds each) with pulsing rings on both
  pictures
- Pause, restart level, found-difference checklist, gold rings with ✓
  badges on both panels, and a big remaining counter
- Synthesised WebAudio sound effects (no audio files) with a mute toggle
- Keyboard: `H` hint, `R` restart, `P` pause, `Enter` confirm
- Click either picture; hit radius is generous

## Run it

Fully offline, no build step, no external assets. Open
`game/index.html` in a desktop browser and play.

For the make.fun hand-in, `node main.ts` (Node 22.18+) copies `game/`
and `screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes the `dossier.json` built by the vendored library.

Screenshot mode for deterministic captures:
`game/index.html?shot=1&level=2&found=4&time=73&score=640` jumps
straight into a level with some differences pre-marked and the clock
frozen.

## Source layout

```
main.ts                  hand-in entry: copy game + screenshots, build dossier
LICENSE                  MIT
game/
  index.html             page shell: HUD, twin panels, overlays
  css/
    layout.css           cabinet, HUD, timer bar, panels, checklist
    overlays.css         start / pause / clear / report overlays, toast
  js/
    drawing-kit.js       shared flat-vector primitives (AGV, cartons, lamps…)
    level-data.js        level catalogue and the 30-difference answer key
    scene-dock.js        Level 1 painter — Inbound Dock
    scene-aisle.js       Level 2 painter — Picking Aisle
    scene-charging.js    Level 3 painter — Charging Bay
    sound.js             WebAudio synth effects
    app.js               state, timer, scoring, hints, input, overlays
screenshots/             real renders of the three levels
```

## make.fun entry

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rinke-zk/night-shift-agv-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rinke-zk/night-shift-agv-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
Entered in [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) on make.fun. Run locally: `node main.ts` hands the game in; open `game/index.html` to play.
