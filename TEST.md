# Test: FILTERS bucket

The M464, M404, M462, M462A, M462B, M402B and M466S as inserts on the inputs of the router, and the McCurdy filters
(M462D EQ155D, M462N EQ155A, M462S EQ150, M462T EQ8991) in FILTERS rack 6.

## Automated test

From a clone of this repository alone: `node test/run.mjs` (it fetches the shell that
[module-interface.json](module-interface.json) names and writes `test/results/`; the guide is "Test a module" in the XTM's
[docs/SDK.md](https://github.com/WardBeckSystems/XTM.WBSps.ca/blob/main/docs/SDK.md#test-a-module)).

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs Filters.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| Links | Each link in the Markdown and HTML of this repo goes to a file that git tracks, and each `#anchor` goes to a heading. |
| The XTM, headless, on FILTERS → FILTERS | Min. 10 modules. The M464, M462, M404, M462A, M462B and M402B show. Buckets 2, 3 and 6 are opened too, and each of their modules shows (6: the M462D, M462N, M462S and M462T). No part is outside its module. No script error. |
| `GET /api/racks` (only when the Tap answers on :8467) | Status 200, JSON with the keys `modules` and `racks` |

Exit 0: each check passed or was skipped. On a failure, the reason is below the summary table. The screenshot is in
the scratch folder.

## Test by hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Open FILTERS → FILTERS. On the RECEIVER of a module, pick an input of the router. Make sure that the IN bars
   move, and that the module transmits `<source>.Filtered` or `<source>.Equalized`.
2. On the M464, turn HF CUT and LF CUT through their eleven positions. Make sure that the lamp of each key comes on
   and that the OUT bars change.
3. On the M404, push EQUALIZER ON (amber lamp). Set HI, BOTH and LO.
4. On an M462, M462A or M462B, turn the gain of a band. Make sure that the sound changes. Double-click the knob.
   Make sure that it goes back to its default.
5. Hold a model number for 0.6 s. Make sure that the module goes to the first place, and that its deep settings
   (IN VU, PREAMP, the curve, SETTINGS, OUT VU) fill the rest. Hold it again or push Escape to go back.
6. Rest the pointer on a control. Make sure that its `/api/racks` call shows.
7. Open FILTERS 6 (the McCurdy filters). On an EQ155D or EQ155A, flip IN / OUT up to IN and turn HF one click at a
   time: each click is 3 dB of cut at 10 kHz to the left of 0, 2 dB of boost at 15 kHz to the right. Flip 60 Hz Rej
   up: a 60 Hz tone drops about 40 dB. Flip IN / OUT down: the audio passes untouched.

Last test by hand: not recorded.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, each pull request
and each week (two at a time; a 429 counts as a pass). To check outside links too, add `--external` to the command
above.
