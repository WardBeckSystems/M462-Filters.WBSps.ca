/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M462 Equalizer (1974|7) in the FILTERS rack: LF / MF / HF, shelf or bell, `HI` Q.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts, src/modules/insert-faces.ts.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';
import { equaliserKeyName, V462, pluginAt, pluginKnob, pluginPush, pluginText, pluginWire, gains, decibelRange, frequencyRange, HIGH_FREQUENCY_AT, LOW_FREQUENCY_AT, downAt } from './kit';

/** The scale legends of a ±15 decibels gain knob. No 0: the name of the band is there (`bandWire`). Why: the three M462 gains share it. */
const GAIN15: [number, string][] = [[0, '15'], [0.1667, '10'], [0.333, '5'], [0.667, '5'], [0.833, '10'], [1, '15']];

/**
 * Changes the M462 editor.rs units (x along the module from the thumb screw, y across) to plugin units:
 * down = 702 − x, across = y. Each band has its gain on its line, its frequency FREQUENCY_UP above, and the BELL / `HI` Q key
 * next to the gain. Why: the M462 editor draws the module on its side.
 */
const turned = (down: number, across: number): [number, number] => [across, 702 - down];
const M462_WINDOW = { top: 172, bottom: 10 };
const FREQUENCY_UP = 80;
const [HIGH_GAIN_DOWN, MIDDLE_GAIN_DOWN, LOW_GAIN_DOWN] = gains(702 - downAt(V462, M462_WINDOW, HIGH_FREQUENCY_AT), -(downAt(V462, M462_WINDOW, LOW_FREQUENCY_AT) - downAt(V462, M462_WINDOW, HIGH_FREQUENCY_AT)) / 2, 3);
/**
 * Makes the wire from the frequency of a band down to its name, which stands at the 0 of the gain knob.
 * Why: the panel of the M462 has the name in the wire, above the gain (the archive photo; user, 2026-12-16).
 * `from`: where the wire starts across; the LF starts after its 200, so that no wire goes through a legend (user, 2026-12-16).
 */
const bandWire = (gainDown: number, name: string, from = 65): PanelItem[] => [
  pluginWire(V462, turned(gainDown + 56, 112), turned(gainDown + FREQUENCY_UP, 112)), pluginWire(V462, turned(gainDown + FREQUENCY_UP, 112), turned(gainDown + FREQUENCY_UP, from)),
  pluginText(V462, ...turned(gainDown + 43, 112), name, 13),
];
const M462_PANEL: Panel = {
  width: +(159 * V462.k).toFixed(2), ...M462_WINDOW,
  items: [
    pluginWire(V462, turned(62, 62), turned(62, 105)),
    ...bandWire(HIGH_GAIN_DOWN, 'HF'), ...bandWire(MIDDLE_GAIN_DOWN, 'MF'), ...bandWire(LOW_GAIN_DOWN, 'LF', 84),
    // HF (red): BELL, gain, frequency.
    pluginText(V462, ...turned(HIGH_GAIN_DOWN + 22, 45), 'BELL', 8.5),
    pluginPush(V462, 'hf_bell', 'HF BELL', ...turned(HIGH_GAIN_DOWN, 45), false, 'white'),
    pluginKnob(V462, decibelRange('hf_gain_db', 15), ...turned(HIGH_GAIN_DOWN, 112), true, 'red', GAIN15, 11),
    pluginKnob(V462, frequencyRange('hf_hz', 1600, 24000), ...turned(HIGH_GAIN_DOWN + FREQUENCY_UP, 45), false, 'red', [[0, '1.6'], [0.3, '4'], [0.6, '10'], [1, '24']], 8),
    // MF (yellow): `HI` Q, gain, frequency.
    // The Q is clear of the key, and the L is clear of the 10 of the gain.
    pluginText(V462, ...turned(MIDDLE_GAIN_DOWN - 19, 28), 'H', 11), pluginText(V462, ...turned(MIDDLE_GAIN_DOWN - 19, 62), 'L', 11), pluginText(V462, ...turned(MIDDLE_GAIN_DOWN + 25, 45), 'Q', 12),
    pluginPush(V462, 'mf_q_high', 'MF HI Q', ...turned(MIDDLE_GAIN_DOWN, 45), false, 'white'),
    pluginKnob(V462, decibelRange('mf_gain_db', 15), ...turned(MIDDLE_GAIN_DOWN, 112), true, 'yellow', GAIN15, 11),
    pluginKnob(V462, frequencyRange('mf_hz', 400, 5400), ...turned(MIDDLE_GAIN_DOWN + FREQUENCY_UP, 45), false, 'yellow', [[0, '.4'], [0.35, '1.2'], [0.7, '3'], [1, '5.4']], 8),
    // LF (green): BELL, gain, frequency.
    pluginText(V462, ...turned(LOW_GAIN_DOWN + 22, 45), 'BELL', 8.5),
    pluginPush(V462, 'lf_bell', 'LF BELL', ...turned(LOW_GAIN_DOWN, 45), false, 'white'),
    pluginKnob(V462, decibelRange('lf_gain_db', 15), ...turned(LOW_GAIN_DOWN, 112), true, 'green', GAIN15, 11),
    pluginKnob(V462, frequencyRange('lf_hz', 25, 400), ...turned(LOW_GAIN_DOWN + FREQUENCY_UP, 45), false, 'green', [[0, '25'], [0.25, '40'], [0.6, '140'], [0.8, '200'], [1, '400']], 6),
    // `EQ` IN (red) and its lamp.
    equaliserKeyName(...pluginAt(V462, ...turned(62, 45))),
    pluginPush(V462, 'eq_in', 'EQ IN', ...turned(62, 45), true, 'red'),
    { kind: 'led', label: 'EQ IN', at: pluginAt(V462, ...turned(62, 116)), colour: 'red', when: ['eq_in'] },
  ],
};

/** The M462 face. Why: index.ts pairs it with the M464; other racks get it through the shell. */
export const M462: InsertFace = {
  id: 'M462', label: 'Equalizer', inKey: 'eq_in', panel: M462_PANEL,
  groups: [
    { title: 'LF', controls: [
      { kind: 'key', key: 'lf_bell', label: 'BELL' },
      { kind: 'knob', key: 'lf_hz', cap: 'green', ticks: 6, label: 'Hz', minimum: 25, maximum: 400, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'lf_gain_db', cap: 'green', label: 'dB', minimum: -15, maximum: 15, step: 0.5, unit: 'dB' },
    ] },
    { title: 'MF', controls: [
      { kind: 'key', key: 'mf_q_high', label: 'HI Q' },
      { kind: 'knob', key: 'mf_hz', cap: 'yellow', ticks: 8, label: 'Hz', minimum: 400, maximum: 5400, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'mf_gain_db', cap: 'yellow', label: 'dB', minimum: -15, maximum: 15, step: 0.5, unit: 'dB' },
    ] },
    { title: 'HF', controls: [
      { kind: 'key', key: 'hf_bell', label: 'BELL' },
      { kind: 'knob', key: 'hf_hz', cap: 'red', ticks: 8, label: 'Hz', minimum: 1600, maximum: 24000, log: true, unit: 'Hz' },
      { kind: 'knob', key: 'hf_gain_db', cap: 'red', label: 'dB', minimum: -15, maximum: 15, step: 0.5, unit: 'dB' },
    ] },
  ],
};
