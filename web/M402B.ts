/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M402B Effects Equalizer (1970|3) in the FILTERS rack: HF, PRESENCE on five frequencies, LF on four or
 * OFF, LF CUT.
 *
 * The DSP (Digital Signal Processing) is the crate of the module repository (MODULES.FILTERS.M402B-Effects-Equalizer/SOFTWARE/plugin), which is also
 * its VST3 / CLAP (CLever Audio Plug-in) plugin. The face follows the 400-series style guide (user, 2026-12-07):
 * - PRESENCE and LF are concentric switches. The frequency is the winged outer ring, with small legends around the
 *   bottom arc. The gain is the small knob on the ring.
 * - HF is a gain knob alone, with no wings.
 * - The gain dial is as the layout drawing B 402-04-005 shows it: 0 at the bottom, "+ 0 −" (boost up the left, cut
 *   up the right), and the name of the band above it.
 * - The LF CUT key and its lamp are at the bottom.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelItem, PanelKnob } from '../../src/modules/insert-rack';
import { inRowHeight, pluginAt, pluginText, gains, HIGH_FREQUENCY_AT, LOW_FREQUENCY_AT, downAt, V176 } from './kit';

const SHELF_LEGENDS = ['10', '8', '6', '4', '2', '0', '3', '6', '9', '12', '15'];
const PRESENCE = ['10', '8', '6', '4', '2', '0', '2', '4', '6', '8', '10'];
const PRESENCE_FREQUENCY = ['5k', '3.4', '2.5', '1.4', '.7'];
const LOW_FREQUENCY = ['250', '150', '100', '70', 'OFF'];

/** Makes a step switch with its legends spread evenly over `arc`. Why: each control of the M402B is a switch. */
const stepSwitch = (key: string, label: string, legends: string[], at: [number, number], diameter: number, arc: [number, number], more: Partial<PanelKnob> = {}): PanelKnob => ({
  kind: 'knob', key, label, at, diameter: diameter, arc, cap: 'black', minimum: 0, maximum: legends.length - 1, step: 1, ticks: legends.length,
  scale: legends.map((legend, position): [number, string] => [position, legend]), fmt: (value: number) => legends[Math.round(value)] ?? '', ...more,
});

const WINDOW = { top: 172, bottom: 18 };
const WIDTH = +(176 * V176.k).toFixed(2);
const [HIGH_GAIN_DOWN, PRESENCE_GAIN_DOWN, LOW_GAIN_DOWN] = gains(downAt(V176, WINDOW, HIGH_FREQUENCY_AT), (downAt(V176, WINDOW, LOW_FREQUENCY_AT) - downAt(V176, WINDOW, HIGH_FREQUENCY_AT)) / 2, 3);
/**
 * The sizes of the concentric switch, in millimetres. RING is the skirt of the winged ring (the guide's 68 of a 200-unit
 * knob), as large as the panel width allows with the lettering. The gain legends are at 1.5 × its radius. The
 * frequency legends are one line further out. The HF knob (no wings) is 56 / 68 of RING. The small knob on the ring
 * is 0.52 of RING. Why: the 400-series style guide gives these ratios.
 */
const RING = 16, RING_RADIUS = RING / 2, GAIN_LEGEND_RADIUS = +(1.5 * RING_RADIUS).toFixed(2), FREQUENCY_LEGEND_RADIUS = +(GAIN_LEGEND_RADIUS + 3.6).toFixed(2);
/** The arcs of the dials. Gain: 10 up the left at −30°, 0 at the bottom, 15 up the right at +30°. Frequency: the bottom arc, 22.5° for each step. Why: drawing B 402-04-005. */
const GAIN_ARC: [number, number] = [-30, -330], FREQUENCY_ARC: [number, number] = [-135, -225];
/** Gives the "+" and "−" legends, one third of a step on each side of 0. Why: the drawing prints "+ 0 −" on the gain dial. */
const signs = (legendCount: number): [number, string][] => [[(legendCount - 1) / 2 - 0.36, '+'], [(legendCount - 1) / 2 + 0.36, '−']];
/** Makes a gain knob: the small knob on a ring (`onRing`) or the HF knob alone. Why: three bands use it. */
const gainSwitch = (key: string, legends: string[], at: [number, number], more: Partial<PanelKnob>): PanelKnob => {
  const gainKnob = stepSwitch(key, 'dB', legends, at, more.onRing ? +(0.523 * RING).toFixed(2) : +(RING * 56 / 68).toFixed(2), GAIN_ARC, { scaleRadius: GAIN_LEGEND_RADIUS, ...more });
  return { ...gainKnob, scale: [...gainKnob.scale, ...signs(legends.length)] };
};
/** Makes one band: its name, its frequency ring (`frequency`, or null for the high band) and its gain knob. Why: HF, PRESENCE and LF have the same layout. */
const band = (name: string, frequency: [string, string, string[]] | null, gainSetting: [string, string[]], down: number): PanelItem[] => {
  const at = pluginAt(V176, 88, down);
  return [
    { kind: 'text', at: [at[0], +(at[1] + FREQUENCY_LEGEND_RADIUS + 0.6).toFixed(2)], text: name, size: 2.8 },
    ...(frequency ? [stepSwitch(frequency[0], frequency[1], frequency[2], at, RING, FREQUENCY_ARC, { wing: true, ticks: 0, scaleRadius: FREQUENCY_LEGEND_RADIUS, small: true })] : []),
    gainSwitch(gainSetting[0], gainSetting[1], at, { onRing: !!frequency }),
  ];
};
/** The LF CUT row, where the other filters have their IN row: "LF" letter over letter, the white key, a wire, the lamp. Why: the rows line up across the rack. */
const cutHeight = inRowHeight(WINDOW), cutKey = 11.5, cutLamp = +(WIDTH * 0.597).toFixed(2);
const M402B_PANEL: Panel = {
  width: WIDTH, ...WINDOW,
  items: [
    ...band('HF', null, ['hf', SHELF_LEGENDS], HIGH_GAIN_DOWN),
    ...band('PRES', ['pres_f', 'kHz', PRESENCE_FREQUENCY], ['pres', PRESENCE], PRESENCE_GAIN_DOWN),
    ...band('LF', ['lf_f', 'Hz', LOW_FREQUENCY], ['lf', SHELF_LEGENDS], LOW_GAIN_DOWN),
    { kind: 'text', at: [+(cutKey - 7.5).toFixed(2), cutHeight], text: 'LF', size: 2.5, down: true },
    { kind: 'wire', from: [cutKey, cutHeight], to: [cutLamp, cutHeight] },
    { kind: 'push', key: 'lf_cut', label: 'LF CUT', at: [cutKey, cutHeight], diameter: 8.4, colour: 'white' },
    { kind: 'led', label: 'LF CUT', at: [cutLamp, cutHeight], colour: 'red', when: ['lf_cut'] },
  ],
};

/** The M402B face. Why: index.ts puts it in rack 3 with the M404. */
export const M402B: InsertFace = {
  id: 'M402B', label: 'Effects EQ', panel: M402B_PANEL,
  groups: [
    { title: 'HF', controls: [{ kind: 'steps', key: 'hf', label: 'dB', legends: SHELF_LEGENDS }] },
    { title: 'PRES', controls: [
      { kind: 'steps', key: 'pres_f', label: 'kHz', legends: PRESENCE_FREQUENCY },
      { kind: 'steps', key: 'pres', label: 'dB', legends: PRESENCE },
    ] },
    { title: 'LF', controls: [
      { kind: 'steps', key: 'lf_f', label: 'Hz', legends: LOW_FREQUENCY },
      { kind: 'steps', key: 'lf', label: 'dB', legends: SHELF_LEGENDS },
      { kind: 'key', key: 'lf_cut', label: 'CUT', title: 'LF CUT' },
    ] },
  ],
};
