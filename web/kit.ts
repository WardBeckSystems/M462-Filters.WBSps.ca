/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The panel kit of the FILTERS rack: the parts and the placement rules that all the module faces share.
 *
 * Why a separate file: each face (M464.ts … M402B.ts) uses the same switches, IN rows and plugin-unit helpers. One
 * kit keeps the parts the same across the rack.
 *
 * Used by: the face files of this repository, and src/modules/insert-kit.ts and src/modules/insert-faces.ts (the shell's
 * re-export of `inRowHeight`).
 */

import type { PanelItem, PanelKnob } from '../../src/modules/insert-rack';

/** Gives the legends of a list of frequencies in hertz (1000 → "1k"); position `off` reads "OFF". Why: the step lists of the faces show the frequencies as the panels print them. */
export const frequencyLegends = (frequencies: number[], off?: number) => frequencies.map((frequency, position) => (position === off ? 'OFF' : frequency >= 1000 ? `${frequency / 1000}k` : `${frequency}`));

/**
 * Makes an eleven-position cut switch, drawn as its knob. `legends` are at the positions. The setting is the position.
 *
 * Why: the M464 and M404 have rotary cut switches, not continuous knobs.
 */
export const cut = (key: string, label: string, legends: string[], at: [number, number], diameter: number, cap: PanelKnob['cap']): PanelKnob => ({
  kind: 'knob', key, label, at, diameter: diameter, cap, minimum: 0, maximum: legends.length - 1, step: 1, ticks: legends.length, fmt: (value) => legends[Math.round(value)] ?? '',
  scale: legends.map((legend, position) => [position, legend] as [number, string]),
});

/**
 * The height of the IN row as a fraction of the panel, from the top. The row is low on the panel, just above the
 * name of the module.
 *
 * Why: the IN row of each filter is at the same height on its module, so that the rows line up across the rack
 * (user, 2026-12-04: all like the equaliser and the M464 filter: red button, line, then light; "make them
 * lower").
 */
export const IN_AT = 0.962;
/** Gives the height in millimetres of the IN row on panel `panel`. Why: the faces and insert-kit.ts place the IN key with it. */
export const inRowHeight = (panel: { top: number; bottom: number }) => +(panel.top - IN_AT * (panel.top - panel.bottom)).toFixed(2);
/**
 * Writes `EQ` letter over letter, to the left of the key at `keyAcross`.
 *
 * Why: the M464 writes `HF` / `LF` this way (user, 2026-12-05: "the L on top of the F is how the E and Q should be on
 * all the modules, no IN").
 */
export const equaliserKeyName = (keyAcross: number, height: number): PanelItem => keyName('EQ', [keyAcross, height]);
/**
 * Writes the short name `name` of a module letter over letter beside its on key at `at` (left of it, or `right`), the
 * gap `gap` millimetres from the key's centre: `EQ` on the filters, `LIM` / `COMP` / `DEESS` on the M466 parts, `NNG` on the M467.
 *
 * Why: user, 2026-12-13: the M467's red key had no letters beside it; mark it NNG letter over letter, as the M466
 * shows `EQ` and `INS` and the M466L `LIM`, and every module added recently in this style. One helper, so the name sits
 * the same on every face.
 * Used by: `equaliserKeyName`, and through src/modules/insert-kit.ts by the faces of the other module repositories.
 */
export const keyName = (name: string, at: [number, number], side: 'left' | 'right' = 'left', gap = 7.5, size = 2.5): PanelItem =>
  ({ kind: 'text', at: [+(at[0] + (side === 'left' ? -gap : gap)).toFixed(2), at[1]], text: name, size, down: true });
/**
 * Makes the IN row of a panel `panelWidth` millimetres wide: `EQ`, the key, a wire, and the lamp.
 *
 * The key is 11.5 millimetres in, as on the M464, so that the letters fit next to it. The lamp is at 0.597 of the width.
 * The M404 keeps its white key and amber lamp (`keyColour`, `lamp`).
 *
 * Why: all the filters have the same IN row (user, 2026-12-04: "red button, line, then LIGHT").
 */
export const inRow = (panelWidth: number, height: number, key: string, label: string, keyColour: 'red' | 'white' = 'red', lamp: 'red' | 'amber' = 'red'): PanelItem[] => {
  const keyAcross = 11.5, lampAcross = +(panelWidth * 0.597).toFixed(2);
  return [
    equaliserKeyName(keyAcross, height),
    { kind: 'wire', from: [keyAcross, height], to: [lampAcross, height] },
    { kind: 'push', key, label, at: [keyAcross, height], diameter: 8.4, colour: keyColour },
    { kind: 'led', label, at: [lampAcross, height], colour: lamp, when: [key] },
  ];
};

/**
 * The scale from the drawing units of a VST3 / CLAP (CLever Audio Plug-in) face to millimetres: `k` millimetres for each unit, `len` units long (property names kept for the launch size).
 *
 * The M462A and M462B use 176 × 770 units across a 1.6 × 7 inches panel. The M462 uses the rack drawing's 159 × 702
 * units. The knob and key sizes come from the plugin kit (Ward-Beck-Plugin-Core panel: knob skirt 21 / 29 units, key
 * ring 14 / 19.5).
 *
 * Why: the faces of the M462, M462A and M462B copy their VST3 / CLAP faces (SOFTWARE/plugin/src/editor.rs in each
 * module repository) (user, 2026-12-03: they did not look like their VST (Virtual Studio Technology) equivalents).
 */
export type PluginScale = { k: number; len: number };
/** The scales of the M462 (702 units) and of the M462A / M462B (770 units). Why: see `PluginScale`. */
export const V462: PluginScale = { k: 178 / 702, len: 702 }, V176: PluginScale = { k: 178 / 770, len: 770 };
/** Changes plugin units (`across`, `down`) to panel millimetres (across, then up). Why: the panel draws in millimetres from the bottom. */
export const pluginAt = (scale: PluginScale, across: number, down: number): [number, number] => [+(across * scale.k).toFixed(2), +((scale.len - down) * scale.k).toFixed(2)];
/** The range of a knob: its key, label, limits, log or linear travel, step and unit. Why: `pluginKnob` and `along` share it. */
export type Range = { key: string; label: string; minimum: number; maximum: number; log?: boolean; step?: number; unit?: string };
/** Gives the value at place `place` (0 … 1) along the travel of a knob. Why: the scale legends are given as places on the travel. */
export const along = (range: Range, place: number) => (range.log ? range.minimum * (range.maximum / range.minimum) ** place : range.minimum + (range.maximum - range.minimum) * place);
/** Makes a knob at plugin units, large or small, with its scale at places along the travel. Why: the VST-style faces place knobs as editor.rs does. */
export const pluginKnob = (pluginScale: PluginScale, range: Range, across: number, down: number, large: boolean, cap: PanelKnob['cap'], scale: [number, string][], ticks: number): PanelKnob => ({
  kind: 'knob', ...range, cap, ticks, at: pluginAt(pluginScale, across, down), diameter: +((large ? 58 : 42) * pluginScale.k).toFixed(2),
  scale: scale.map(([place, legend]) => [along(range, place), legend] as [number, string]),
});
/** Makes a push key at plugin units. Why: the VST-style faces place keys as editor.rs does. */
export const pluginPush = (scale: PluginScale, key: string, label: string, across: number, down: number, large: boolean, colour: 'red' | 'white' | 'black'): PanelItem =>
  ({ kind: 'push', key, label, at: pluginAt(scale, across, down), diameter: +((large ? 39 : 28) * scale.k).toFixed(2), colour });
/** Makes a text at plugin units, with its size in plugin units. Why: the VST-style faces place legends as editor.rs does. */
export const pluginText = (scale: PluginScale, across: number, down: number, text: string, size: number): PanelItem => ({ kind: 'text', at: pluginAt(scale, across, down), text: text, size: +(size * scale.k).toFixed(2) });
/** Makes a wire between two points in plugin units. Why: the VST-style faces draw wires as editor.rs does. */
export const pluginWire = (scale: PluginScale, start: [number, number], end: [number, number]): PanelItem => ({ kind: 'wire', from: pluginAt(scale, start[0], start[1]), to: pluginAt(scale, end[0], end[1]) });

/**
 * The drop of an elbow, in plugin units: from the frequency control (50) to the gain knob (126).
 *
 * Why: each elbow is square: it falls as far as it goes across (user, 2026-12-04: the M462 lines have the right
 * proportions, the rise equal to the run; the same for the others).
 */
export const DROP = 126 - 50;
/** How far above a gain knob its band name stands, in plugin units: the place of the 0 legend. `NAME_GAP` keeps the wire clear of the letters. */
const NAME_UP = 36, NAME_GAP = 12;
/**
 * Makes the wire from a frequency control to its gain knob: across, then 90° down to the name of the band, which
 * stands at the 0 of the gain knob, in place of the figure.
 *
 * Why: the M462 has this wire, and the user wants it on each band (user, 2026-12-04: "I want the line from knob to
 * knob … and the offset by 90 degrees"; "nice similar looking elbows"). The name is in the line, above the gain, as on
 * the panels of the M462, M462A and M462B (the archive photos; user, 2026-12-16: the high frequency name where the 0 is).
 */
export const pluginElbow = (scale: PluginScale, from: [number, number], gain: [number, number], name: string): PanelItem[] => [
  pluginWire(scale, from, [gain[0], from[1]]), pluginWire(scale, [gain[0], from[1]], [gain[0], gain[1] - NAME_UP - NAME_GAP]),
  pluginText(scale, gain[0], gain[1] - NAME_UP, name, 12),
];
/** Gives `gainCount` gain positions, `pitch` apart, from `first`. Why: the gains on the right side have equal spaces (user, 2026-12-04: "the gains should be evenly spaced"). */
export const gains = (first: number, pitch: number, gainCount: number) => Array.from({ length: gainCount }, (_, position) => first + position * pitch);

/** The scale legends of a ±14 decibels gain knob. No 0: the name of the band is there (`pluginElbow`). Why: the M462A and M462B gains share it. */
export const GAIN14: [number, string][] = [[0, '-14'], [0.25, '-7'], [0.75, '+7'], [1, '+14']];
/** Gives a gain range of ±`most` decibels in 0.5 decibels steps. Why: each equaliser band has one. */
export const decibelRange = (key: string, most: number): Range => ({ key, label: 'dB', minimum: -most, maximum: most, step: 0.5, unit: 'dB' });
/** Gives a log frequency range in hertz. Why: each swept band has one. */
export const frequencyRange = (key: string, lowest: number, highest: number): Range => ({ key, label: 'Hz', minimum: lowest, maximum: highest, log: true, unit: 'Hz' });

/**
 * The heights of the high and low frequency gains, as fractions of the panel from the top. The middle gains have equal spaces
 * between them.
 *
 * Why: the high frequency gains and the low frequency gains of the M462, M462A and M462B are each on one line across the rack, for each
 * window of the panel (user, 2026-12-05: the low gains on one horizon, and the high frequency gains too).
 */
export const HIGH_FREQUENCY_AT = 0.2, LOW_FREQUENCY_AT = 0.82;
/** Changes a fraction `fraction` of the way down panel `panel` to plugin down units. Why: the faces place the gains with HIGH_FREQUENCY_AT and LOW_FREQUENCY_AT. */
export const downAt = (scale: PluginScale, panel: { top: number; bottom: number }, fraction: number) => +(scale.len - (panel.top - fraction * (panel.top - panel.bottom)) / scale.k).toFixed(1);
