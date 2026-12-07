# Momentum Is Terrain

[![make.fun bounty](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/banggipalok-coder/momentum-terrain/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/banggipalok-coder/momentum-terrain/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)

A complete, original, offline 7v7 soccer game in one static HTML file.
Arunika Athletic (teal and gold) face Vesper Rovers (crimson and white)
under floodlights in a three-round cup run.

## The one law

**Every completed pass paints a glowing lane on the pitch in the passing
team's colour.** Your players run and pass faster on their own lanes. An
interception or tackle erases the lane it cuts, so the terrain you built
can be stolen in one touch. Connect a lane network from your half into
the final third and the shot charges: it glows, bends in flight, and
beats keepers who would save an ordinary strike. Momentum is not a
meter here — it is terrain you create, defend, and lose.

## How to play

Open `game/index.html` in a desktop browser. No network, no build step.

| Action | Input |
| --- | --- |
| Move | WASD or arrow keys |
| Aim pass / shot | Mouse |
| Pass | Click or J |
| Through-ball | K |
| Shoot | Hold and release Space |
| Sprint | Shift |
| Tackle | E when defending |
| Switch player | Q or Tab |
| Pause / help / restart | P / H / R |

Pick a difficulty on the menu (1 Amateur, 2 Pro, 3 Legend), press Enter,
and win to advance: quarter-final, semi-final, final. Losing or drawing
ends the cup run; Enter starts again.

## Scope, honestly counted

- 7v7 with goalkeeper AI at both ends, teammate runs into space,
  opponent pressing, lane-cutting second defender, and AI carriers that
  dribble, pass, and shoot.
- Lane graph with 14-second decay, on-lane speed and pass bonuses,
  interception/tackle lane erasure, and connected-network charged shots.
- 3-minute matches shown as 90 minutes, kickoffs after goals, throw-ins,
  corners, goal kicks, fouls with free kicks, stamina, three
  difficulties, pause/help, restart, and cup progression.
- Broadcast scorebug with score, minute, cup round, lane and cut counts,
  plus a crowd momentum meter fed by lanes, cuts, saves, and goals.
- Generated WebAudio crowd, whistle, kick, lane-cut, and goal sounds.
  Zero external files: no CDN, fonts, or images anywhere in the game.
- Deterministic screenshot staging (`?shot=cover|goal|setpiece|fulltime`),
  an AI-vs-AI demo (`?demo=1`), and an in-page systems self-test
  (`?selftest=1`) that exercises lane painting, cutting, decay, charged
  shots, passing, and full time.

## Layout

- `game/index.html` — the whole game: LaneGraph, TeamAI, GoalkeeperAI,
  SetPieces, CrowdMomentum, AudioEngine, and the night-stadium renderer.
- `main.ts` — Node 22 dossier builder; copies `game/` and
  `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes
  `dossier.json` via the vendor kit.
- `screenshots/` — four real renders from the game's own staging modes.

## Licence

MIT. See `LICENSE`.
