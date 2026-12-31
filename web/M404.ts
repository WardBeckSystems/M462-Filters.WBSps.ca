/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M404 Hi-Lo Pass Equalizer (1968|1) in the FILTERS rack: `HI` / BOTH / `LO`, LF and HF CUT with OFF.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { frequencyLegends, cut, inRowHeight, inRow } from './kit';

/**
 * The M404 panel, from the M404A outline drawing (404-04-010): HF CUT ×1K, the `HI` / BOTH / `LO` selector, LF CUT ×100,
 * and EQUALIZER ON with its lamp, on a 1.58 in panel. Why: there is no hole trace, so the parts come from the drawing.
 */
const M404_PANEL: Panel = {
  width: 40.13, top: 152, bottom: 14,
  items: [
    cut('hf', 'HF CUT', ['.5', '1', '2', '3', '4', '5', '6', '8', '10', '12', 'OFF'], [20, 135.7], 17, 'black'),
    { kind: 'text', at: [20, 122.6], text: 'HF CUT ×1K', size: 2.4 },
    { kind: 'knob', key: 'mode', label: 'SECTION', values: ['hi', 'both', 'lo'], at: [20, 95.2], diameter: 17, minimum: 0, maximum: 2, step: 1, ticks: 3,
      fmt: (position) => ['HI', 'BOTH', 'LO'][Math.round(position)] ?? '', scale: [[0, 'HI'], [1, 'BOTH'], [2, 'LO']] },
    cut('lf', 'LF CUT', ['OFF', '.7', '1', '1.5', '2.5', '5', '10', '20', '30', '40', '50'], [20, 53.6], 17, 'black'),
    { kind: 'text', at: [20, 40.5], text: 'LF CUT ×100', size: 2.4 },
    ...inRow(40.13, inRowHeight({ top: 152, bottom: 14 }), 'eq_on', 'EQUALIZER ON', 'white', 'amber'),
  ],
};

/** The M404 face. Why: index.ts pairs it with the M462A and the M402B. */
export const M404: InsertFace = {
  id: 'M404', label: 'Hi-Lo Pass EQ', inKey: 'eq_on', panel: M404_PANEL,
  groups: [
    { title: 'SECTION', controls: [{ kind: 'choice', key: 'mode', label: 'SECTION', choices: [['hi', 'HI'], ['both', 'BOTH'], ['lo', 'LO']] }] },
    { title: 'CUT', controls: [
      { kind: 'steps', key: 'lf', label: 'LF', legends: frequencyLegends([0, 70, 100, 150, 250, 500, 1000, 2000, 3000, 4000, 5000], 0) },
      { kind: 'steps', key: 'hf', label: 'HF', legends: frequencyLegends([500, 1000, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 0], 10) },
    ] },
  ],
};
