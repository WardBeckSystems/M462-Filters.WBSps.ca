/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The McCurdy filters (user, 2026-12-19: "call them filters"): four faces after the McCurdy Radio equalisers in the
 * user's photos, each under a free Ward-Beck model number with the McCurdy model on its face as homage.
 *
 *   M462N  McCURDY FILTER EQ155A: the EQ155 on its navy panel (caps HF yellow, LF black, f and Q blue, LEVEL green)
 *   M462D  McCURDY FILTER EQ155D: the same EQ155 on its woodgrain panel (one DSP (Digital Signal Processing), two faces)
 *   M462S  McCURDY FILTER EQ150: the silver EQ150, blue silk-screen: HF, PRES / MLF, LF, `3K Hz` / `6K Hz`, IN / OUT
 *   M462T  McCURDY FILTER EQ8991: the navy three-band equaliser: HF, the mid band, LF ±10 with OFF at the centre, the
 *          `6 KHz` / `3 KHz` key and the OUT / IN key. The model is from McCurdy's console brochure (page 20: EQ8791 and
 *          EQ8991, switches of ±10 decibels in steps of 2, the two differing only in front panel dimensions; the EQ8991 is pictured)
 *
 * The DSP is Ward-Beck-Plugin-Core inserts/src/mccurdy.rs (the EQ155's steps solved to its data sheet). The settings
 * are switch positions (HF, LF: 0 … 10, 5 flat) and knob values; the knobs are the McCurdy knobs
 * (src/views/xtm/controls/mccurdy-filter-knobs.ts), and the panels, caps and toggles are drawn by
 * css/components/insert-rack.css for these four models.
 *
 * Why a separate file: the McCurdy filters have their own rack (FILTERS rack 6), loaded with the FILTERS view only.
 * Used by: src/views/filters-view.ts.
 */

import type { InsertFace, Panel, PanelItem, PanelKnob } from '../../src/modules/insert-rack';

/** The width and the band of every McCurdy panel, in millimetres (as the M464's). */
const WIDTH = 53.54, TOP = 178, BOTTOM = 30;

/** The legends of the EQ155's and EQ150's HF and LF switches, position 0 … 10. */
const SHELF_LEGENDS = ['15', '12', '9', '6', '3', '0', '2', '4', '6', '8', '10'];
/** The legends of the EQ8991's switches: OFF at the centre. */
const THREE_BAND_LEGENDS = ['10', '8', '6', '4', '2', 'OFF', '2', '4', '6', '8', '10'];
/** The legends of the EQ150's PRES knob: PRES 8 … 2, 0, MLF 2 … 8. */
const PRESENCE_LEGENDS = ['8', '6', '4', '2', '0', '2', '4', '6', '8'];
/** What each EQ155 position means, for the knob's title. */
const SHELF_MEANING = ['CUT 15 dB', 'CUT 12 dB', 'CUT 9 dB', 'CUT 6 dB', 'CUT 3 dB', '0', 'BOOST 2 dB', 'BOOST 4 dB', 'BOOST 6 dB', 'BOOST 8 dB', 'BOOST 10 dB'];

/**
 * Makes a stepped switch drawn as a knob: positions 0 … legends − 1, its legends round it.
 * Why: the McCurdy HF / LF / PRES controls are rotary switches that click between their printed positions.
 */
const stepped = (key: string, label: string, legends: string[], at: [number, number], diameter: number, meaning: (position: number) => string, extra: Partial<PanelKnob> = {}): PanelKnob => ({
  kind: 'knob', key, label, at, diameter: diameter, cap: 'black', minimum: 0, maximum: legends.length - 1, step: 1, ticks: 0,
  fmt: (value) => meaning(Math.round(value)), scale: legends.map((legend, position) => [position, legend] as [number, string]), ...extra,
});

/** Engraved text. */
const text = (words: string, at: [number, number], size = 2.6): PanelItem => ({ kind: 'text', at, text: words, size });

/** The McCurdy badge slot: html key "badge", `width` millimetres wide. */
const badge = (at: [number, number], width: number): PanelItem => ({ kind: 'html', key: 'badge', at, width: width });

/**
 * The period McCurdy badge of the faces: the elongated outline, wide at the top, the big "m" and the small "cCURDY"
 * (the photos' simpler badge; the cast badge is the looks' brand mark). In the panel's own ink (currentColor).
 */
const BADGE = '<svg class="mc-face-badge" viewBox="0 0 44 18" aria-hidden="true"><path d="M1.2 1.2H42.8L38.6 16.8H5.4Z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>'
  + '<text x="13" y="13.6" font-family="Georgia, \'Times New Roman\', serif" font-size="15" font-weight="700" fill="currentColor" text-anchor="middle">m</text>'
  + '<text x="29" y="8.4" font-family="Georgia, \'Times New Roman\', serif" font-size="5" font-weight="700" fill="currentColor" text-anchor="middle">c CURDY</text>'
  + '<path d="M20.5 10.4H38" stroke="currentColor" stroke-width="0.9"/></svg>';
/**
 * Gives the html parts of a McCurdy face: the badge, and the McCurdy model silk-screened on the face. Why: the face keeps
 * the McCurdy number while its rack id is the Ward-Beck one. The data-homage mark is not on this text but on the
 * number in the module's top (the face's `homage`, set by the shell's insert-rack.ts, as on every homage face).
 */
const faceHtml = (model: string) => () => ({
  badge: BADGE,
  model: `<span class="ir-t mc-face-model" style="font-size:calc(var(--u) * 3.9)">${model}</span>`,
});
/** The model slot: html key "model". */
const modelSlot = (at: [number, number]): PanelItem => ({ kind: 'html', key: 'model', at, width: 22 });

/**
 * The EQ155 panel (the EQ155A photo, laid out to the module): HF and LF switches, the PRESENCE row (f, Q), LEVEL with
 * its + / − toggle, then IN / OUT, the ON / OFF light and `60 Hz REJ`, the model and the badge.
 */
const equaliser155Panel = (model: string): Panel => ({
  width: WIDTH, top: TOP, bottom: BOTTOM,
  items: [
    text('HF−', [7.5, 167], 3), text('HF+', [46, 167], 3),
    stepped('high_step', 'HF', SHELF_LEGENDS, [26.8, 152], 18, (position) => `HF ${SHELF_MEANING[position]}`),
    text('LF−', [7.5, 136.5], 3), text('LF+', [46, 136.5], 3),
    stepped('low_step', 'LF', SHELF_LEGENDS, [26.8, 121.5], 18, (position) => `LF ${SHELF_MEANING[position]}`),
    { kind: 'wire', from: [3, 110.5], to: [50.5, 110.5] },
    text('PRESENCE', [26.8, 105.5], 3.1),
    text('f', [5.5, 101], 3.1), text('Q', [48.5, 101], 3.1),
    { kind: 'knob', key: 'presence_frequency', label: 'PRESENCE f', at: [13.5, 92.5], diameter: 13, cap: 'black', minimum: 700, maximum: 5000, log: true, unit: 'Hz', ticks: 0, scale: [[700, '700'], [5000, '5K']] },
    { kind: 'knob', key: 'presence_quality', label: 'PRESENCE Q', at: [39.5, 92.5], diameter: 13, cap: 'black', minimum: 0, maximum: 1, step: 0.01, ticks: 0, fmt: (value) => (value < 0.02 ? 'MIN' : value > 0.98 ? 'MAX' : `${Math.round(value * 100)} %`), scale: [[0, 'Min'], [1, 'Max']] },
    text('LEVEL', [26.8, 78.5], 3.1),
    { kind: 'knob', key: 'presence_level', label: 'LEVEL', at: [13.5, 66.5], diameter: 13, cap: 'black', minimum: 0, maximum: 10, step: 0.1, unit: 'dB', ticks: 0, scale: [[0, '0'], [10, '10']] },
    text('+', [44.5, 73], 3.4), text('−', [44.5, 60.5], 3.4),
    { kind: 'push', key: 'presence_boost', label: 'LEVEL + (boost) / − (cut)', at: [38.5, 66.5], diameter: 5.2, colour: 'black' },
    { kind: 'wire', from: [3, 56.5], to: [50.5, 56.5] },
    text('IN', [11.5, 53.5], 2.8), text('OUT', [11.5, 38.5], 2.8),
    { kind: 'push', key: 'insert', label: 'IN / OUT', at: [11.5, 47], diameter: 5.2, colour: 'black' },
    { kind: 'led', label: 'ON / OFF', at: [25.5, 47], colour: 'red', meter: 'lamp', size: 3.6 },
    text('60 Hz Rej', [40.5, 53.5], 2.8), text('OUT', [40.5, 38.5], 2.8),
    { kind: 'push', key: 'hum_reject', label: '60 Hz REJ', at: [40.5, 47], diameter: 5.2, colour: 'black' },
    modelSlot([13, 32.5]),
    badge([40.5, 32.5], 12),
  ],
});

/** The control list of an EQ155 face (for the deep view and the faces without a panel). */
const EQ155_GROUPS: InsertFace['groups'] = [
  { title: 'HF / LF', controls: [
    { kind: 'steps', key: 'high_step', label: 'HF', legends: SHELF_LEGENDS },
    { kind: 'steps', key: 'low_step', label: 'LF', legends: SHELF_LEGENDS },
  ] },
  { title: 'PRESENCE', controls: [
    { kind: 'knob', key: 'presence_frequency', label: 'f', minimum: 700, maximum: 5000, log: true, unit: 'Hz' },
    { kind: 'knob', key: 'presence_quality', label: 'Q', minimum: 0, maximum: 1, step: 0.01 },
    { kind: 'knob', key: 'presence_level', label: 'LEVEL', minimum: 0, maximum: 10, step: 0.1, unit: 'dB' },
    { kind: 'key', key: 'presence_boost', label: '+', title: 'LEVEL + (boost) / − (cut)' },
  ] },
  { title: 'SWITCHES', controls: [
    { kind: 'key', key: 'hum_reject', label: '60 Hz', title: '60 Hz REJ' },
    { kind: 'key', key: 'insert', label: 'IN', title: 'IN / OUT' },
  ] },
];

/** Gives the EQ155 face `model` (EQ155A or EQ155D) as rack module `id`. */
const equaliser155 = (id: string, model: string): InsertFace => ({
  id, label: `McCURDY FILTER ${model}`, panel: equaliser155Panel(model), groups: EQ155_GROUPS, html: faceHtml(model), homage: model,
  // the A / B key of the rack (XTM (Ward-Beck XTM console) issue 445): between the model name and the badge, where the panel is free
  pairAt: [29.5, 33],
});

/** The McCurdy EQ155A (navy). */
export const M462N: InsertFace = equaliser155('M462N', 'EQ155A');
/** The McCurdy EQ155D (woodgrain). */
export const M462D: InsertFace = equaliser155('M462D', 'EQ155D');

/**
 * The EQ150 panel (the three EQ150 photos): the badge at the top, HF, PRES / MLF, the 3K / 6K toggle, LF, IN / OUT.
 * Everything on the centre line of the panel, 26.8 (user, 2026-12-20: "the knobs need to be centered").
 */
const EQ150_PANEL: Panel = {
  width: WIDTH, top: TOP, bottom: BOTTOM,
  items: [
    badge([26.8, 166], 14),
    text('−', [8.3, 155.5], 3.2), text('+', [45.3, 155.5], 3.2),
    stepped('high_step', 'HF', SHELF_LEGENDS, [26.8, 141], 16.5, (position) => `HF ${SHELF_MEANING[position]}`),
    text('HF', [26.8, 129], 2.8),
    text('+', [8.3, 119.5], 3.2), text('+', [45.3, 119.5], 3.2),
    stepped('presence_step', 'PRES', PRESENCE_LEGENDS, [26.8, 106], 16.5, (position) => (position < 4 ? `PRES +${PRESENCE_LEGENDS[position]} dB` : position > 4 ? `MLF +${PRESENCE_LEGENDS[position]} dB` : '0')),
    text('PRES', [8.8, 95], 2.8), text('MLF', [44.8, 95], 2.8),
    text('3K Hz', [9.8, 86.5], 2.6), text('6K Hz', [43.8, 86.5], 2.6),
    { kind: 'push', key: 'presence_high', label: 'PRES 3K Hz / 6K Hz', at: [26.8, 86.5], diameter: 5.2, colour: 'black' },
    text('−', [8.3, 76], 3.2), text('+', [45.3, 76], 3.2),
    stepped('low_step', 'LF', SHELF_LEGENDS, [26.8, 62.5], 16.5, (position) => `LF ${SHELF_MEANING[position]}`),
    text('LF', [26.8, 50.5], 2.8),
    text('OUT', [11.8, 44], 2.8), text('IN', [41.8, 44], 2.8),
    { kind: 'push', key: 'insert', label: 'IN / OUT', at: [26.8, 44], diameter: 5.2, colour: 'black' },
    modelSlot([26.8, 35]),
  ],
};

/** The McCurdy EQ150 (silver, blue silk-screen). */
export const M462S: InsertFace = {
  id: 'M462S', label: 'McCURDY FILTER EQ150', panel: EQ150_PANEL, html: faceHtml('EQ150'), homage: 'EQ150',
  // the A / B key of the rack (XTM issue 445): right of the model name, inside the printed frame
  pairAt: [44.5, 35],
  groups: [
    { title: 'EQ150', controls: [
      { kind: 'steps', key: 'high_step', label: 'HF', legends: SHELF_LEGENDS },
      { kind: 'steps', key: 'presence_step', label: 'PRES', legends: PRESENCE_LEGENDS },
      { kind: 'key', key: 'presence_high', label: '6K', title: 'PRES 3K Hz / 6K Hz' },
      { kind: 'steps', key: 'low_step', label: 'LF', legends: SHELF_LEGENDS },
      { kind: 'key', key: 'insert', label: 'IN', title: 'IN / OUT' },
    ] },
  ],
};

/**
 * The three-band filter's switches turn the photo's way: OFF at the bottom, the cuts up the left to 10 at the top
 * left, the boosts up the right (arc −30° … −330°, as the M402B's gain).
 */
const THREE_BAND_ARC: [number, number] = [-30, -330];
/**
 * The three-band values that no McCurdy document gives: the 1972 console catalog (page 20) prints the ±10 decibels in
 * steps of 2 and the 3 / 6 kilohertz mid, but no shelf frequency and no Q (quality factor) for the mid. The DSP
 * (Digital Signal Processing) uses these chosen ones, and the hover text says so.
 */
const THREE_BAND_CHOSEN: Record<string, string> = { HF: '15 kHz shelf', MID: 'Q 1', LF: '40 Hz shelf' };
/** What a three-band position means. */
const threeBandMeaning = (band: string) => (position: number) => `${position === 5 ? `${band} OFF` : `${band} ${position < 5 ? 'CUT' : 'BOOST'} ${THREE_BAND_LEGENDS[position]} dB`} (${THREE_BAND_CHOSEN[band]}: chosen, not published)`;

/** The three-band panel (the green-background photo, stood upright): HF, the mid band with its key, LF with OUT / IN. */
const THREE_BAND_PANEL: Panel = {
  width: WIDTH, top: TOP, bottom: BOTTOM,
  items: [
    text('HF−', [6, 140], 3), text('HF+', [47.5, 140], 3),
    stepped('high_step', 'HF', THREE_BAND_LEGENDS, [27, 151], 17, threeBandMeaning('HF'), { arc: THREE_BAND_ARC, ticks: 11 }),
    text('−', [6, 106], 3.4), text('+', [47.5, 106], 3.4),
    stepped('middle_step', 'MID', THREE_BAND_LEGENDS, [27, 117], 17, threeBandMeaning('MID'), { arc: THREE_BAND_ARC, ticks: 11 }),
    { kind: 'push', key: 'middle_low', label: 'MID 6 KHz / 3 KHz (latched)', at: [18, 97], diameter: 6.5, colour: 'red' },
    text('□ 6KHz', [35, 100], 2.6), text('■ 3KHz', [35, 94], 2.6),
    text('LF−', [6, 72], 3), text('LF+', [47.5, 72], 3),
    stepped('low_step', 'LF', THREE_BAND_LEGENDS, [27, 83], 17, threeBandMeaning('LF'), { arc: THREE_BAND_ARC, ticks: 11 }),
    { kind: 'push', key: 'insert', label: 'OUT / IN (latched)', at: [18, 63], diameter: 6.5, colour: 'red' },
    text('□ OUT', [34, 66], 2.6), text('■ IN', [34, 60], 2.6),
    badge([27, 40], 14),
    // the EQ8991's front prints no model: the slot stays unprinted (css/components/insert-rack.css)
    modelSlot([27, 33]),
  ],
};

/** The McCurdy EQ8991 three-band (navy). */
export const M462T: InsertFace = {
  id: 'M462T', label: 'McCURDY FILTER EQ8991', panel: THREE_BAND_PANEL, html: faceHtml('EQ8991'), homage: 'EQ8991',
  groups: [
    { title: 'EQ8991', controls: [
      { kind: 'steps', key: 'high_step', label: 'HF', legends: THREE_BAND_LEGENDS },
      { kind: 'steps', key: 'middle_step', label: 'MID', legends: THREE_BAND_LEGENDS },
      { kind: 'key', key: 'middle_low', label: '3K', title: 'MID 6 KHz / 3 KHz' },
      { kind: 'steps', key: 'low_step', label: 'LF', legends: THREE_BAND_LEGENDS },
      { kind: 'key', key: 'insert', label: 'IN', title: 'OUT / IN' },
    ] },
  ],
};

/** Gives copy `copy` of face `face` (M462D, M462D.2 …), the first starting a new rack when `rackBreak`. */
const copyOf = (face: InsertFace, copy: number, rackBreak = false): InsertFace => ({ ...face, id: copy === 1 ? face.id : `${face.id}.${copy}`, rackBreak });

/**
 * The McCurdy filters' rack, ten modules wide: three EQ155D, three EQ155A, two EQ150, two three-band filters.
 * Why: the user's photo shows the EQ155Ds as a row of five; one rack holds every McCurdy filter, each more than once,
 * as the other FILTERS racks hold their models.
 */
export const MCCURDY_FACES: InsertFace[] = [
  copyOf(M462D, 1, true), copyOf(M462D, 2), copyOf(M462D, 3),
  copyOf(M462N, 1), copyOf(M462N, 2), copyOf(M462N, 3),
  copyOf(M462S, 1), copyOf(M462S, 2),
  copyOf(M462T, 1), copyOf(M462T, 2),
];
