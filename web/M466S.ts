/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M466S Noise Reduction in the FILTERS rack (user, 2026-12-07: "a M466S that is a Noise reduction
 * plugin. It should be styled on the M466 but be a noise reduction set up with controls").
 *
 * It uses the panel of the M466, with the holes where the M466 has them. Each part has a noise reduction job
 * (Ward-Beck-Plugin-Core inserts/src/m466s.rs, spectral, Wiener type):
 *
 *   12 / 6 lamps     REDUCTION over 12 / 6 decibels (the M466's LIMIT lamps)
 *   REDUCTION        the most it takes away, 0 … 40 decibels (a floor, never a hard gate)        LIMIT `THLD`'s place
 *   `THLD`             how far over the noise a sound must be to be kept, −10 … +20 decibels         SENS's place
 *   NR lamp + key    the spectral reduction in / out                                         `LIM`'s place
 *   `RLS`              how slowly a band closes after a sound, 10 milliseconds … 1 second                      the limiter's `RLS`
 *   LEARN            in: it learns the noise (play only the noise), out: it uses it           DS's place
 *   ADAPT            it follows the noise all the time (a steady fan, hiss, air)              `GR` / VU (Volume Unit)'s place
 *   SMOOTH           less warble ("birdies"), more smear, 0 … 100 %                          DS-NG's place
 *   HUM lamp + key   notches on the mains and four harmonics; 50 / 60 hertz beside it           `COMP`'s place
 *
 * The module has no `INS` key (user, 2026-12-09: "the `INS` button can go away"). It is always in: the face sends
 * insert: true.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { racks } from '../../src/audio/engine/racks';
import { across } from '../../src/modules/insert-kit';

/** The M466S panel, moved 5 millimetres across as the M466 is. Why: the holes are where the M466 has them. */
const M466S_PANEL: Panel = {
  width: 57, top: 199, bottom: 20,
  items: across([
    // The REDUCTION 12 / 6 lamps.
    { kind: 'led', label: 'REDUCTION over 12 dB', at: [10.94, 192.58], colour: 'amber', meter: 'led12' },
    { kind: 'text', at: [4.2, 192.58], text: '12' },
    { kind: 'text', at: [11, 186.9], text: 'REDUCE', size: 2.3 },
    { kind: 'led', label: 'REDUCTION over 6 dB', at: [10.87, 181.17], colour: 'green', meter: 'led6' },
    { kind: 'text', at: [4.2, 181.17], text: '6' },
    // REDUCTION, the NR lamp above its red key, and `RLS`.
    { kind: 'knob', flute: true, key: 'reduction_db', label: 'REDUCTION', at: [11.95, 165.11], diameter: 11, cap: 'black', minimum: 0, maximum: 40, step: 0.5, unit: 'dB',
      scale: [[0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40']] },
    { kind: 'text', at: [12, 154.4], text: 'REDUCTION', size: 2.3 },
    { kind: 'led', label: 'NR (reducing over 3 dB)', at: [10.94, 146.24], colour: 'red', meter: 'nr_led', when: ['nr'] },
    { kind: 'wire', from: [10.94, 146.24], to: [10.94, 133] },
    { kind: 'push', key: 'nr', label: 'NR (noise reduction in / out)', at: [10.94, 133], diameter: 9.2, colour: 'red' },
    { kind: 'text', at: [3, 133], text: 'NR', size: 2.3, down: true },
    { kind: 'knob', flute: true, key: 'rls_ms', label: 'RLS', at: [34.08, 144.69], diameter: 11, cap: 'black', minimum: 10, maximum: 1000, log: true, unit: 'ms', scale: [[10, '10ms'], [1000, '1s']] },
    { kind: 'text', at: [34, 134.4], text: 'RLS' },
    // `THLD`.
    { kind: 'knob', flute: true, key: 'thld_db', label: 'THLD', at: [33.53, 181.17], diameter: 11, cap: 'black', minimum: -10, maximum: 20, step: 0.5, unit: 'dB',
      scale: [[-10, '-10'], [0, '0'], [10, '+10'], [20, '+20']] },
    { kind: 'text', at: [34, 169.2], text: 'THLD' },
    // LEARN (black, with its amber lamp), ADAPT (white), SMOOTH (the large black knob).
    // The lamp is above its key: on the left it covered the L of LEARN.
    { kind: 'led', label: 'LEARNING', at: [10.79, 124.6], colour: 'amber', meter: 'learning', size: 3.4 },
    { kind: 'push', key: 'learn', label: 'LEARN (in: learn the noise, play only the noise; out: use it)', at: [10.79, 115.58], diameter: 9.2, colour: 'black' },
    { kind: 'text', at: [3, 115.58], text: 'LEARN', size: 2.3, down: true },
    { kind: 'push', key: 'adapt', label: 'ADAPT (follow the noise all the time)', at: [10.87, 99.51], diameter: 9.2, colour: 'white' },
    { kind: 'text', at: [10.9, 92.3], text: 'ADAPT', size: 2.2 },
    { kind: 'knob', flute: true, key: 'smooth', label: 'SMOOTH', at: [33.77, 115.04], diameter: 15, minimum: 0, maximum: 100, step: 1, unit: '%', ticks: 11, scale: [[0, '0'], [100, '100']] },
    { kind: 'text', at: [34, 102.4], text: 'SMOOTH' },
    // HUM: the lamp above its red key, and the 50 / 60 key (white) next to it.
    // The small square VU shows the output, between ADAPT and HUM (user, 2026-12-09: "this needs the smal square vu
    // meter"). It has a black bezel (user, 2026-12-09: "it can be larger and have a black bezel"; insert-rack.css).
    // It is as wide as the module (user, 2026-12-12: "the meter here can be the width of the modules").
    { kind: 'vu', at: [23.5, 68], width: 50, height: 35, meter: 'vu', square: true },
    { kind: 'led', label: 'HUM', at: [11.18, 40.82], colour: 'red', when: ['hum'] },
    { kind: 'wire', from: [11.18, 50.5], to: [11.18, 45] },
    { kind: 'push', key: 'hum', label: 'HUM (notch the mains and four harmonics)', at: [11.18, 29.0], diameter: 9.2, colour: 'red' },
    { kind: 'text', at: [3, 29.0], text: 'HUM', size: 2.3, down: true },
    { kind: 'push', key: 'hum60', label: '60 Hz mains (out: 50 Hz)', at: [34, 35.93], diameter: 9.2, colour: 'white' },
    { kind: 'text', at: [27.6, 28.6], text: '50', size: 2.2 },
    { kind: 'text', at: [40.4, 28.6], text: '60', size: 2.2 },
  ], 5),
  // There is no `INS` key (user, 2026-12-09: "the `INS` button can go away", "and things move down"). The module is always in.
};

/**
 * The M466S face. Its face shows M401 (user, 2026-12-08: "this should be called M401") and NOISE SUPPRESSOR, as the
 * WBS (Ward-Beck Systems) 401-3. It is olive green, with black fluted knobs, the red key in chrome and smoked keys
 * (css/components/insert-rack.css, 2026-12-09). Its DSP (Digital Signal Processing) and its saved settings keep the id M466S.
 *
 * Why: index.ts puts it at the end of rack 1 and rack 3.
 */
export const M466S: InsertFace = {
  id: 'M466S', model: 'M401', label: 'Noise Suppressor', groups: [], panel: M466S_PANEL,
  // The lamps come from the DSP. The VU shows the output (0 VU = −20 decibels relative to full scale, as on the M406M).
  meters: (live) => {
    if (!live) return {};
    // There is no `INS` key, so the module is always in. A module that was saved "out" is put back in.
    if (live.settings.insert === false) racks.set(live.id, { insert: true });
    return { ...live.meters, vu: Math.max(-120, ...(live.out_dbfs ?? [])) + 20 };
  },
};
