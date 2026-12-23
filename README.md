# Turbo Tiki Harbor Kart GP

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Khanhduy203/best-kart-racer-game-20261222-1600/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Khanhduy203/best-kart-racer-game-20261222-1600/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

**Bounty:** https://make.fun/bounty/best-kart-racer-game-20261222-1600

A sunset pseudo-3D kart grand prix around a harbor circuit — palm trees, paper
lanterns, tiki statues, grandstands, billboards and a lighthouse, all drawn in
code on a single canvas. Eight racers, three laps, item mayhem. One HTML file,
no libraries, no network: open `game/index.html` in any desktop browser and race.

![Starting grid](screenshots/1-grid.jpg)
![Mid-race drift](screenshots/2-race.jpg)
![Rocket boost and bubble shield](screenshots/3-item.jpg)
![Victory](screenshots/4-finish.jpg)

## How to play

You start 8th on the grid. Fight through the pack over 3 laps of the Harbor
Circuit against seven named rivals (Mako, Coral, Captain, Sandy, Reef, Breeze
and Pebble) with rubber-band AI that keeps the race close to the line.

| Control | Action |
| --- | --- |
| ← → ↑ ↓ or WASD | Steer, accelerate, brake / reverse |
| SHIFT (hold in a corner) | Drift — release for a mini-turbo, hold longer for a super mini-turbo |
| SPACE | Use the held item |
| P / Esc | Pause |
| R | Restart race |
| M | Mute |
| H | Controls help overlay (pauses the race; H or Esc closes it) |
| Mouse / touch | Menus, difficulty, kart colour, on-screen touch buttons |

Hold ↑ during the countdown and release at GO for a rocket start.

## Features

- **Pseudo-3D chase-cam circuit** built from ~1,050 road segments with curves,
  hills, red/white rumble strips, sand shoulders, checkered start/finish and a
  lantern-hung start gantry; parallax sunset sky, sea glitter and island ridges.
- **8 detailed karts** — body shell, racing stripe, spoiler, exhausts, driver
  helmet, number plates and name tags — with lean, bounce, boost flames and
  spin-out stars.
- **Item system**: floating ★ crates grant a Rocket Boost, Bubble Shield
  (blocks one hit), Banana Peel (dropped behind you) or Star Surge
  (invincible, bump rivals to spin them). Leaders draw defence, trailers draw
  comebacks.
- **Drift mini-turbos** with a charge bar and coloured sparks, off-road slowdown
  with dust and screen shake, kart-to-kart contact, and AI that boosts, drops
  peels and spins out on yours.
- **Full HUD**: lap counter, race timer, best lap, big position readout, live
  8-racer standings with gaps, circuit minimap with racer dots, item slot,
  active-effect timers, arc speedometer, event feed and centre toasts.
- **Race flow**: title screen with difficulty select (Rookie / Pro / Legend)
  and six kart colours, 3-2-1-GO countdown with traffic lights, final-lap
  callout, confetti finish and a full results table with times.
- **Synthesised audio**: WebAudio engine hum that follows your speed, pickup
  chimes, boost whoosh, countdown beeps and a finish fanfare — no audio files.
- **Screenshot modes** for deterministic renders: `game/index.html?shot=grid`,
  `?shot=race`, `?shot=item`, `?shot=finish`.

## Running the entry program

`node main.ts` (Node 22+, standard library only) copies `game/` and
`screenshots/` into `/output` (override with `OUTPUT_DIR`) and writes the
deterministic `dossier.json` via the vendored `vendor/makefun-game.ts`.
