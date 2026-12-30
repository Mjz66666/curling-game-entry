# Frostline Curling

[![Entered on make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/best-curling-game-20261228-2125)
[![Rank](https://make.fun/badge/best-curling-game-20261228-2125/Mjz66666/curling-game-entry/rank.svg)](https://make.fun/best-curling-game-20261228-2125/Mjz66666/curling-game-entry)
[![Reward](https://make.fun/badge/best-curling-game-20261228-2125/Mjz66666/curling-game-entry/reward.svg)](https://make.fun/best-curling-game-20261228-2125/Mjz66666/curling-game-entry)

[Entered on make.fun](https://make.fun/best-curling-game-20261228-2125/Mjz66666/curling-game-entry)

Play the Alpine Open as the red Foxes against the gold Lynx. Run `node serve.ts` with Node 22.18+ and open [the local rink](http://localhost:8080). The game uses Canvas and Web Audio with no build step or external assets.

## Controls

| Action | Keyboard | Mouse |
|---|---|---|
| Start, next end, rematch | Enter | Click the result or start screen |
| Aim across the sheet | Left / Right, Shift for fine aim | Click or drag on ice |
| Weight | Up / Down | Drag the weight bar |
| Spin | Q / E | Click the curl scale |
| Deliver | Space or Enter | Click Deliver |
| Sweep | Press again and hold Space | Hold the mouse button during the slide |
| Sound | M | Click Sound |

The dotted line predicts the unswept path until first contact or rest. Aim above a target for right curl. Try 15% for a guard, 62% for a draw to the button, or 95% for a takeout. Brush early to carry farther and reduce curl. Release to let the stone bend.

## Match rules

Each of four ends has six stones per side. Lynx open the match. The hammer gives the last throw to the team that did not score in the preceding end. A blank end leaves it unchanged. A tied match ends in a draw.

Stones must clear the hog line and stay off the side rails. A stone entirely beyond the back line is out. All guards can be hit. Only stones touching the house count. The closest team scores one for each stone closer to the button than the opponent's best. An exact tie for closest blanks the end.

## Reproduce and check

- `node scripts/simulate.mjs` exercises physics, four ends, restart and deterministic scene setup.
- `node scripts/screenshot.mjs` uses Playwright Core and a cached Chromium headless shell under `~/.cache/ms-playwright`. Set `CHROMIUM_PATH` for another executable. Use `--offline` to serve the files through Playwright routing without binding a port.
- Open `/?shot=cover&seed=1` or choose `play`, `sweep`, or `end`. Input resumes the frozen position.
- After capture, run `MAKEFUN_OUTPUT_DIR=out node main.ts` then `node scripts/gates.mjs out`. Repeat with a fresh second output directory and compare with `diff -qr out out2`.
