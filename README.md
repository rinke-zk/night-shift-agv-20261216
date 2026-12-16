# DAY SHIFT — Spot 10 Differences in the AGV Warehouse

**5 sunny levels × 10 differences = 50 finds.** Twin pictures side by
side — **ORIGINAL** vs **WITH 10 DIFFERENCES** — click either side,
beat the bell, build combos. Timed, hinted, graded S/A/B/C.

![Start screen — 5 levels](screenshots/1-start.jpg)
![Sortation Hub — spot 10 differences](screenshots/2-sort.jpg)
![Rooftop Garden — spot 10 differences](screenshots/3-garden.jpg)
![Shift report — grade, score table](screenshots/4-report.jpg)

## The game

Five hand-drawn flat-vector scenes, ten differences each. Differences
are **config-driven, not static pictures**: every level is a
`Level{name, tag, seconds, paint, diffs[]}` whose
`DiffItem{id, x, y, r, tier, label}` entries flip switches in one
shared scene painter — the right panel repaints the identical scene
with only the ten answer-key switches changed, so everything else is
geometrically identical and every find is hit-tested by coordinates.

| Level | Scene | What changes |
| --- | --- | --- |
| 1 | **Inbound Dock** | dock sign flips, carton vanishes, cone gone, lamp off, beacon shape, clock hands, barcode stripes, floor arrow… |
| 2 | **Picking Aisle** | aisle sign A3→A8, gripper drops its parcel, scanner arch ✗, bin repainted, status digits… |
| 3 | **Charging Bay** | sign bolt→moon, plug pulled, tool cart gone, fan blade, battery meter, fleet %… |
| 4 | **Sortation Hub** | conveyor parcels, robot arm, chutes, balloons, worker, flags… |
| 5 | **Rooftop Garden** | sunflowers, beehive, solar panels, butterflies, bunting, AGV gardener… |

Differences are layered — three obvious (objects gone, signs flipped),
four medium (recolours, status lights), three fine-detail (digits,
stripes, clock hands) — spread across corners and centre, each
readable by shape or brightness, not hue alone.

## Systems (all implemented, see `game/js/app.js`)

- **State machine**: start → playing → paused / clear / failed → final
  shift report with per-level table and S/A/B/C grade
- **Scoring**: `score = 100/find + 20×combo-step + 5×seconds-left`;
  wrong click −5s and combo reset, hint −10s (3 per level, pulsing
  rings on both panels)
- **Timer**: per-level countdown, progress bar, low-time warning,
  blinking clock, tick sounds in the last ten seconds
- **Feedback**: thin red found-rings with ✓ badges on both panels,
  panel shake + red ✗ on a miss, toasts, remaining counter,
  spoiler-free progress dots (answers never listed)
- **Sound**: synthesised WebAudio effects, no audio files, mute toggle
- **Input**: click either picture (generous hit radius), keyboard
  `H` hint · `R` restart · `P` pause · `Enter` confirm
- **Screenshot mode**: `game/index.html?shot=1&level=4&found=3` —
  deterministic captures (`screen=start|clear|final` too)

## Run it

Fully offline, no build step, no external assets. Open
`game/index.html` in a desktop browser and play. For the make.fun
hand-in, `node main.ts` (Node 22.18+) copies `game/` and
`screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes the `dossier.json` built by the vendored library.

## Source layout

```
main.ts                  hand-in entry: copy game + screenshots, build dossier
LICENSE                  MIT
game/
  index.html             page shell: compact HUD, twin panels, overlays
  css/
    layout.css           bright cabinet, HUD, timer bar, panels, progress dots
    overlays.css         start / pause / clear / report overlays, toast
  js/
    drawing-kit.js       shared flat-vector primitives (AGV, cartons, lamps, bunting…)
    level-data.js        Level catalogue + 50-difference answer key (DiffItem config)
    scene-dock.js        Level 1 painter — Inbound Dock
    scene-aisle.js       Level 2 painter — Picking Aisle
    scene-charging.js    Level 3 painter — Charging Bay
    scene-sort.js        Level 4 painter — Sortation Hub
    scene-garden.js      Level 5 painter — Rooftop Garden
    sound.js             WebAudio synth effects
    app.js               diffEngine: state machine, hit-test, timer, scoring, hints
screenshots/             real renders: start, two levels, shift report
```

## make.fun entry

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rinke-zk/night-shift-agv-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rinke-zk/night-shift-agv-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entered in [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) on make.fun. Run locally: `node main.ts` hands the game in; open `game/index.html` to play.
