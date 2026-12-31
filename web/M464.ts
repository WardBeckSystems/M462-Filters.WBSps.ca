/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M464 High Pass Low Pass Filter (1976|9) in the FILTERS rack: LF CUT and HF CUT, eleven positions
 * each, 18 decibels/oct.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { frequencyLegends, cut } from './kit';

/**
 * The M464 panel, as its repository draws it. The holes come from MECHANICAL/<M>.model.json (millimetres, x across from the left
 * edge, y up from the bottom). The legends come from the front-panel drawings. The caps come from PHOTOS/.
 * Why: the face must look like the module.
 */
const M464_PANEL: Panel = {
  width: 53.54, top: 178, bottom: 30,
  // The legends are small: eleven of them stand around a 12 millimetres knob.
  // All parts are 5.5 millimetres across, so that they are on the centre of the panel (user, 2026-12-09: "m464 should be centered").
  items: [
    { ...cut('hf', 'HF CUT', ['500', '1k', '2k', '3k', '4k', '5k', '6k', '8k', '10k', '12k', '15k'], [26.81, 154.37], 12, 'red'), small: true },
    { kind: 'text', at: [26.81, 142.6], text: 'Hz', size: 2.3 },
    { kind: 'wire', from: [17.00, 125.98], to: [37.31, 125.98] },
    { kind: 'push', key: 'hf_in', label: 'HF CUT in', at: [17.00, 125.98], diameter: 8.4, colour: 'red' },
    { kind: 'text', at: [9.50, 125.98], text: 'HF', size: 2.5, down: true },
    { kind: 'led', label: 'HF CUT in', at: [37.31, 125.98], colour: 'red', when: ['hf_in'] },
    { ...cut('lf', 'LF CUT', ['27', '45', '70', '100', '150', '220', '330', '500', '1k', '2k', '4k'], [26.73, 68.75], 12, 'green'), small: true },
    { kind: 'text', at: [26.73, 57], text: 'Hz', size: 2.3 },
    { kind: 'wire', from: [17.00, 35.5], to: [37.46, 35.5] },
    { kind: 'push', key: 'lf_in', label: 'LF CUT in', at: [17.00, 35.5], diameter: 8.4, colour: 'red' },
    { kind: 'text', at: [9.50, 35.5], text: 'LF', size: 2.5, down: true },
    { kind: 'led', label: 'LF CUT in', at: [37.46, 35.5], colour: 'red', when: ['lf_in'] },
  ],
};

/** The M464 face. Why: index.ts pairs it with the M462 in rack 1. */
export const M464: InsertFace = {
  id: 'M464', label: 'HP / LP Filter', panel: M464_PANEL,
  groups: [
    { title: 'LF CUT', controls: [
      { kind: 'key', key: 'lf_in', label: 'LF', title: 'LF CUT in' },
      { kind: 'steps', key: 'lf', label: 'LF Hz', legends: frequencyLegends([27, 45, 70, 100, 150, 220, 330, 500, 1000, 2000, 4000]) },
    ] },
    { title: 'HF CUT', controls: [
      { kind: 'key', key: 'hf_in', label: 'HF', title: 'HF CUT in' },
      { kind: 'steps', key: 'hf', label: 'HF Hz', legends: frequencyLegends([500, 1000, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000]) },
    ] },
  ],
};
