# Paper Kite Post

[![make.fun competition](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/c/best-flight-game-20261220-1200)
[![make.fun rank](https://make.fun/badge/best-flight-game-20261220-1200/yamamoto78/paper-kite-post-flight/rank.svg)](https://make.fun/c/best-flight-game-20261220-1200)
[![make.fun reward](https://make.fun/badge/best-flight-game-20261220-1200/yamamoto78/paper-kite-post-flight/reward.svg)](https://make.fun/c/best-flight-game-20261220-1200)

A golden-hour mail flight. You pilot a little red-and-cream biplane on the
evening post run over patchwork farmland: thread eight brass rings, drop
parachute parcels onto the marked fields, dodge the festival balloons, and
bring her home slow onto the grass strip before dusk.

## How to play

Open `game/index.html` in a desktop browser — it plays fully offline from
its own files, no network needed.

- **Arrow keys / WASD** — bank and climb/dive
- **Shift / Ctrl** — throttle up / down
- **Space** — drop a parcel (watch for the glowing DROP HERE fields)
- **M** — mute the engine and chimes

The HUD shows altitude, airspeed and throttle gauges, a compass with
heading, route progress to the home strip, and an arrow to your next
objective. Rings are worth 150, a parcel on the marked field 200, and a
smooth landing on the home strip 300 plus a bonus per delivery. Bump a
balloon and you lose speed and points. Land too fast and you will be told
to go around; land in a field and the parcels still survive.

## What is in here

- `game/index.html` — the whole game: canvas chase view over recognisable
  terrain (patchwork fields, a river, village houses, windmills), the
  aircraft in frame with lit instruments, rings and a runway ahead.
- `screenshots/` — real renders of the game (`?shot=start|play|drop|land`
  stages the scenes).
- `main.ts` — assembles the hand-in: copies `game/` and `screenshots/` to
  the output directory, writes `dossier.json`, and exits.
- `vendor/makefun-game.ts` — the make.fun kit dossier builder, unchanged.

## License

MIT — see `LICENSE`.
