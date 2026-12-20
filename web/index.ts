/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The FILTERS rack: the Ward-Beck cut filters and equalisers as inserts on the inputs of the router.
 *
 * Each module runs its own Rust DSP (Digital Signal Processing): the crate of its MODULES.FILTERS.<Mxxx> repository, which is also its VST3 / CLAP (CLever Audio Plug-in)
 * plugin. Each module has its own file (M464.ts … M466S.ts). The panel parts that they share are in kit.ts.
 *
 *   M464   High Pass Low Pass Filter (1976): LF CUT and HF CUT, eleven positions each, 18 decibels/oct
 *   M404   Hi-Lo Pass Equalizer (1968): `HI` / BOTH / `LO`, LF and HF CUT with OFF
 *   M462   Equalizer (1974): LF / MF / HF, shelf or bell, `HI` Q
 *   M462A  Equalizer Module (1976): LF 50 / 150, swept MID with Q, HF 10k, DRIVE
 *   M462B  Parametric `EQ` (1974): LF, LMF and HMF with Q, HF
 *   M402B  Effects Equalizer (1970): HF, PRES on five frequencies, LF on four or OFF, LF CUT
 *   M466S  Noise Reduction: the panel of the M466, used for spectral noise reduction (REDUCTION, `THLD`, `RLS`, LEARN,
 *          ADAPT, SMOOTH, HUM 50 / 60)
 *   M464V  Variable Filter (2026|59, rack 4; its own repository Variable-Filter.WBSps.ca): HP / LP / BP / NOTCH / AP,
 *          Butterworth / Bessel / Linkwitz-Riley, 6 … 48 decibels/oct, 10 hertz … 22 kilohertz
 *   M462P  Parametric Equalizer (2026|59, rack 4, two wide; Parametric-EQ.WBSps.ca): 32 bands, bell / shelves / notch /
 *          flat-top, and their curve
 *
 *   M462D / M462N / M462S / M462T  the McCurdy filters (2026, rack 6; McCurdy.ts): EQ155D, EQ155A, EQ150 and the
 *          three-band filter, the McCurdy models on their faces
 *
 * Why: the user asked for filters and equalisers on the inputs of the router (PROCESSING → FILTERS).
 *
 * Used by: src/app.ts (FiltersView), src/views/data-stream-view.ts (FILTER_FACES).
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { M464 } from './M464';
import { M404 } from './M404';
import { M462 } from './M462';
import { M462A } from './M462A';
import { M462B } from './M462B';
import { M402B } from './M402B';
import { M466S } from './M466S';

/**
 * Makes four pairs of filter `leftFace` and equaliser `rightFace`, with the copy numbers from `from` (.2, .3 …).
 *
 * Why: each rack holds four of the same filter and equaliser pair (user, 2026-12-06: two racks, each with four same equalisers
 * and filters). Rack 1: M464 M462, M464.2 M462.2 … Rack 2: M404 M462A, M404.2 M462A.2 …, then two M462B (user,
 * 2026-12-06: "make 2 of these M462B"). Rack 3 holds the M402B (user, 2026-12-06: "new filter based on the M402B").
 * The plug-connection sheet 402-02-011 pairs the M402 family with the M404: M404.5 M402B, M404.6 M402B.2 …
 * When `first` is false, the first module starts a new rack.
 */
const pairs = (leftFace: InsertFace, rightFace: InsertFace, first: boolean, from = [1, 1]): InsertFace[] =>
  [0, 1, 2, 3].flatMap((pairIndex) => [leftFace, rightFace].map((face, side) => {
    const copyNumber = from[side] + pairIndex;
    return { ...face, id: copyNumber === 1 ? face.id : `${face.id}.${copyNumber}`, rackBreak: !first && pairIndex === 0 && side === 0 };
  }));
/**
 * Gives copy `k` of the M466S noise reduction.
 *
 * Why: two M466S close rack 1 and rack 3, so that each of these racks is ten wide (user, 2026-12-07: "in the filters
 * I would like a M466S").
 */
const noiseSuppressor = (copyNumber: number): InsertFace => ({ ...M466S, id: copyNumber === 1 ? 'M466S' : `M466S.${copyNumber}` });
/** All the faces of the FILTERS rack, in rack order. Why: the rack and the DATA view show the same modules. */
export const FILTER_FACES: InsertFace[] = [...pairs(M464, M462, true), noiseSuppressor(1), noiseSuppressor(2), ...pairs(M404, M462A, false), M462B, { ...M462B, id: 'M462B.2' }, ...pairs(M404, M402B, false, [5, 1]), noiseSuppressor(3), noiseSuppressor(4)];

/** The FILTERS view. Why: src/app.ts builds each footer view through one class with `build()`. */
export class FiltersView {
  constructor(private element: HTMLElement) {}
  /** Draws the rack of FILTER_FACES in the view's element. Why: InsertRack draws and controls the modules. */
  build(): this {
    new InsertRack(this.element, FILTER_FACES, 'EQ').build();
    return this;
  }
}
