/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M462B Parametric `EQ` (1974|7) in the FILTERS rack: LF, LMF and HMF with Q, HF.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts, src/modules/insert-faces.ts.
 */

import type { InsertFace, Panel, PanelItem, PanelKnob } from '../../src/modules/insert-rack';
import { inRowHeight, inRow, pluginKnob, pluginText, pluginWire, DROP, pluginElbow, gains, GAIN14, decibelRange, frequencyRange, HIGH_FREQUENCY_AT, LOW_FREQUENCY_AT, downAt, V176 } from './kit';

/** The Q scale legends of the M462B (editor.rs, 176 × 770 units from the photo: HF red, HMF amber, LMF yellow, LF green, `EQ` IN at the bottom). Why: the two Q knobs share it. */
const QUALITY_LEGENDS: [number, string][] = [[0, '.5'], [1, '3']];
/** One band of the M462B: name, key prefix, cap colour, frequency range, scale, and a Q knob or not. Why: `band` draws the four bands from this data. */
type Band = { name: string; key: string; cap: PanelKnob['cap']; hz: [number, number]; scale: [number, string][]; q?: boolean };
/** The distance in plugin units from a frequency down to its Q knob. It is more than on the M462A, because the panel has the space. Why: user, 2026-12-04: "fan this downwards ... use the space". */
const QUALITY_UNDER = 57;
/** Makes one band at gain height `gainDown`: name, elbow, Q (if any), frequency and gain. Why: the four bands have the same layout. */
const band = (bandData: Band, gainDown: number): PanelItem[] => [
  ...pluginElbow(V176, [50, gainDown - DROP], [126, gainDown], bandData.name),
  ...(bandData.q ? [
    pluginWire(V176, [50, gainDown - DROP], [50, gainDown - DROP + QUALITY_UNDER]),
    pluginKnob(V176, { key: `${bandData.key}_q`, label: 'Q', minimum: 0.5, maximum: 3, step: 0.05 }, 50, gainDown - DROP + QUALITY_UNDER, false, 'black', QUALITY_LEGENDS, 6),
    pluginText(V176, 50, gainDown - DROP + QUALITY_UNDER + 25, 'Q', 10),
  ] : []),
  pluginKnob(V176, frequencyRange(`${bandData.key}_hz`, ...bandData.hz), 50, gainDown - DROP, false, bandData.cap, bandData.scale, 9),
  pluginKnob(V176, decibelRange(`${bandData.key}_gain_db`, 14), 126, gainDown, false, bandData.cap, GAIN14, 11),
];
/** The four bands, top to bottom. Why: `band` draws them in this order. */
const BANDS: Band[] = [
  { name: 'HF', key: 'hf', cap: 'red', hz: [3000, 16000], scale: [[0, '3k'], [0.5, '8'], [1, '16']] },
  { name: 'HMF', key: 'hmf', cap: 'amber', hz: [800, 8000], scale: [[0, '.8k'], [0.5, '3'], [1, '8']], q: true },
  { name: 'LMF', key: 'lmf', cap: 'yellow', hz: [150, 2000], scale: [[0, '150'], [0.5, '600'], [1, '2k']], q: true },
  { name: 'LF', key: 'lf', cap: 'green', hz: [30, 400], scale: [[0, '30'], [0.5, '120'], [1, '400']] },
];
const WINDOW = { top: 172, bottom: 18 };
const HIGH_DOWN = downAt(V176, WINDOW, HIGH_FREQUENCY_AT), LOW_DOWN = downAt(V176, WINDOW, LOW_FREQUENCY_AT);
const M462B_PANEL: Panel = {
  width: +(176 * V176.k).toFixed(2), ...WINDOW,
  items: [
    ...gains(HIGH_DOWN, (LOW_DOWN - HIGH_DOWN) / 3, 4).flatMap((gainDown, bandIndex) => band(BANDS[bandIndex], gainDown)),
    ...inRow(+(176 * V176.k).toFixed(2), inRowHeight({ top: 172, bottom: 18 }), 'eq_in', 'EQ IN'),
  ],
};

/** The M462B face. Why: index.ts puts two in rack 2; other racks get it through the shell. */
export const M462B: InsertFace = {
  id: 'M462B', label: 'Parametric EQ', inKey: 'eq_in', panel: M462B_PANEL,
  groups: [
    { title: 'LF', controls: [
      { kind: 'knob', key: 'lf_hz', cap: 'green', ticks: 9, label: 'Hz', minimum: 30, maximum: 400, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'lf_gain_db', cap: 'green', label: 'dB', minimum: -14, maximum: 14, step: 0.5, unit: 'dB' },
    ] },
    { title: 'LMF', controls: [
      { kind: 'knob', key: 'lmf_hz', cap: 'yellow', ticks: 9, label: 'Hz', minimum: 150, maximum: 2000, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'lmf_q', ticks: 6, label: 'Q', minimum: 0.5, maximum: 3, step: 0.05 },
      { kind: 'knob', key: 'lmf_gain_db', cap: 'yellow', label: 'dB', minimum: -14, maximum: 14, step: 0.5, unit: 'dB' },
    ] },
    { title: 'HMF', controls: [
      { kind: 'knob', key: 'hmf_hz', cap: 'amber', ticks: 9, label: 'Hz', minimum: 800, maximum: 8000, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'hmf_q', ticks: 6, label: 'Q', minimum: 0.5, maximum: 3, step: 0.05 },
      { kind: 'knob', key: 'hmf_gain_db', cap: 'amber', label: 'dB', minimum: -14, maximum: 14, step: 0.5, unit: 'dB' },
    ] },
    { title: 'HF', controls: [
      { kind: 'knob', key: 'hf_hz', cap: 'red', ticks: 9, label: 'Hz', minimum: 3000, maximum: 16000, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'hf_gain_db', cap: 'red', label: 'dB', minimum: -14, maximum: 14, step: 0.5, unit: 'dB' },
    ] },
  ],
};
