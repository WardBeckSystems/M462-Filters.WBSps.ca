/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M462A Equalizer Module (1976|9) in the FILTERS rack: LF 50 / 150, swept MID with Q, HF 10k, DRIVE.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts, src/modules/insert-faces.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { inRowHeight, inRow, pluginKnob, pluginPush, pluginText, pluginWire, DROP, pluginElbow, GAIN14, decibelRange, frequencyRange, HIGH_FREQUENCY_AT, LOW_FREQUENCY_AT, downAt, V176 } from './kit';

/** The distance in plugin units from the MID frequency down to its Q knob. Why: the Q is under its frequency, with a wire to it. */
const QUALITY_UNDER = 52;

/** The window of the M462A panel (editor.rs, 176 × 770 units from the photo): HF red, MID yellow, LF green, OPAMP SAT, `EQ` IN at the bottom. Why: the gains line up with HIGH_FREQUENCY_AT and LOW_FREQUENCY_AT. */
const WINDOW = { top: 172, bottom: 35 };
const HIGH_DOWN = downAt(V176, WINDOW, HIGH_FREQUENCY_AT), LOW_DOWN = downAt(V176, WINDOW, LOW_FREQUENCY_AT), MIDDLE_DOWN = (HIGH_DOWN + LOW_DOWN) / 2;
const M462A_PANEL: Panel = {
  w: +(176 * V176.k).toFixed(2), ...WINDOW,
  items: [
    // The gains are on the right, as on the M462 and M462B. The shape keys and the Qs are on the left, the side of
    // the filter (user, 2026-12-04).
    ...pluginElbow(V176, [50, HIGH_DOWN - DROP], [126, HIGH_DOWN], 'HF'),
    pluginKnob(V176, decibelRange('hf_gain_db', 14), 126, HIGH_DOWN, false, 'red', GAIN14, 11),
    pluginPush(V176, 'hf_10k', 'HF 10k (out: 3k)', 50, HIGH_DOWN - DROP, false, 'white'),
    pluginText(V176, 50, HIGH_DOWN - DROP - 21, 'SHELF', 8.5), pluginText(V176, 50, HIGH_DOWN - DROP + 21, '10k / 3k', 8),
    ...pluginElbow(V176, [50, MIDDLE_DOWN - DROP], [126, MIDDLE_DOWN], 'MID'),
    pluginWire(V176, [50, MIDDLE_DOWN - DROP], [50, MIDDLE_DOWN - DROP + QUALITY_UNDER]),
    pluginKnob(V176, frequencyRange('mid_hz', 200, 7000), 50, MIDDLE_DOWN - DROP, false, 'yellow', [[0, '.2'], [0.35, '1'], [0.7, '3'], [1, '7k']], 9),
    pluginKnob(V176, decibelRange('mid_gain_db', 14), 126, MIDDLE_DOWN, false, 'yellow', GAIN14, 11),
    pluginKnob(V176, { key: 'mid_q', label: 'Q', min: 0.6, max: 2.5, step: 0.05 }, 50, MIDDLE_DOWN - DROP + QUALITY_UNDER, false, 'black', [[0, '.6'], [1, '2.5']], 6),
    pluginText(V176, 50, MIDDLE_DOWN - DROP + QUALITY_UNDER + 32, 'Q', 10),
    ...pluginElbow(V176, [50, LOW_DOWN - DROP], [126, LOW_DOWN], 'LF'),
    pluginWire(V176, [50, LOW_DOWN - DROP], [50, LOW_DOWN - DROP + 62]),
    pluginKnob(V176, decibelRange('lf_gain_db', 14), 126, LOW_DOWN, false, 'green', GAIN14, 11),
    pluginPush(V176, 'lf_150', 'LF 150 (out: 50)', 50, LOW_DOWN - DROP, false, 'white'),
    pluginText(V176, 50, LOW_DOWN - DROP - 21, '50 / 150', 8.5),
    pluginPush(V176, 'lf_shelf', 'LF SHELF', 50, LOW_DOWN - DROP + 62, false, 'white'),
    pluginText(V176, 50, LOW_DOWN - DROP + 83, 'LF SHELF', 8.5),
    // OPAMP SAT is to the left of the HF gain, below the HF key. The LF gain, on its line, uses the old place at the bottom.
    pluginKnob(V176, { key: 'drive_pct', label: 'OPAMP SAT', min: 0, max: 100, step: 1, unit: '%' }, 50, HIGH_DOWN + 14, false, 'white', [[0, '0'], [0.5, '50'], [1, '100']], 6),
    pluginText(V176, 50, HIGH_DOWN + 64, 'OPAMP SAT', 8.5),
    ...inRow(+(176 * V176.k).toFixed(2), inRowHeight({ top: 172, bottom: 35 }), 'eq_in', 'EQ IN'),
  ],
};

/** The M462A face. Why: index.ts pairs it with the M404; other racks get it through the shell. */
export const M462A: InsertFace = {
  id: 'M462A', label: 'Equalizer', inKey: 'eq_in', panel: M462A_PANEL,
  groups: [
    { title: 'LF', controls: [
      { kind: 'key', key: 'lf_150', label: '150', title: 'LF at 150 Hz (out: 50 Hz)' },
      { kind: 'key', key: 'lf_shelf', label: 'SHELF' },
      { kind: 'knob', key: 'lf_gain_db', cap: 'green', label: 'dB', min: -14, max: 14, step: 0.5, unit: 'dB' },
    ] },
    { title: 'MID', controls: [
      { kind: 'knob', key: 'mid_hz', cap: 'yellow', ticks: 9, label: 'Hz', min: 200, max: 7000, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'mid_q', ticks: 6, label: 'Q', min: 0.6, max: 2.5, step: 0.05 },
      { kind: 'knob', key: 'mid_gain_db', cap: 'yellow', label: 'dB', min: -14, max: 14, step: 0.5, unit: 'dB' },
    ] },
    { title: 'HF', controls: [
      { kind: 'key', key: 'hf_10k', label: '10k', title: 'HF at 10 kHz' },
      { kind: 'knob', key: 'hf_gain_db', cap: 'red', label: 'dB', min: -14, max: 14, step: 0.5, unit: 'dB' },
      { kind: 'knob', key: 'drive_pct', cap: 'white', ticks: 6, label: 'DRIVE', min: 0, max: 100, step: 1, unit: '%' },
    ] },
  ],
};
