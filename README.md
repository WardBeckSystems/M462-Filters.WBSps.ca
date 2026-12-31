# M462-Filters.WBSps.ca: the FILTERS bucket

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M464 High Pass Low Pass Filter** | CUTS THE LOWS AND THE HIGHS | [#filters](https://xtm.wbsps.ca/#filters) | [M464](https://github.com/WardBeckSystems/MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter) | [wbs-m464](https://github.com/WardBeckSystems/MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter/tree/main/SOFTWARE/plugin/src) |
| **M462 Equalizer** | HF, MF AND LF EQUALIZER | [#filters](https://xtm.wbsps.ca/#filters) | [M462](https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module) | [wbs-m462](https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module/tree/main/SOFTWARE/plugin/src) |
| **M404 Hi-Lo Pass Equalizer** | LF CUT AND HF CUT, OR ONE ALONE | [#filters-2](https://xtm.wbsps.ca/#filters-2) | [M404](https://github.com/WardBeckSystems/MODULES.FILTERS.M404-Equalizer) | [wbs-m404](https://github.com/WardBeckSystems/MODULES.FILTERS.M404-Equalizer/tree/main/SOFTWARE/plugin/src) |
| **M462A Equalizer Module** | HF, SWEPT MID AND LF, WITH OPAMP SAT | [#filters-2](https://xtm.wbsps.ca/#filters-2) | [M462A](https://github.com/WardBeckSystems/MODULES.FILTERS.M462A-Equalizer-Module) | [wbs-m462a](https://github.com/WardBeckSystems/MODULES.FILTERS.M462A-Equalizer-Module/tree/main/SOFTWARE/plugin/src) |
| **M462B Parametric EQ** | FOUR SWEPT BANDS: HF, HMF, LMF AND LF | [#filters-2](https://xtm.wbsps.ca/#filters-2) | [M462B](https://github.com/WardBeckSystems/MODULES.FILTERS.M462B-Equalizer-Module) | [wbs-m462b](https://github.com/WardBeckSystems/MODULES.FILTERS.M462B-Equalizer-Module/tree/main/SOFTWARE/plugin/src) |
| **M402B Effects Equalizer** | HF, PRES AND LF, WITH LF CUT | [#filters-3](https://xtm.wbsps.ca/#filters-3) | [M402B](https://github.com/WardBeckSystems/MODULES.FILTERS.M402B-Effects-Equalizer) | [wbs-m402b](https://github.com/WardBeckSystems/MODULES.FILTERS.M402B-Effects-Equalizer/tree/main/SOFTWARE/plugin/src) |
| **M401 Noise Suppressor** | SPECTRAL NOISE REDUCTION AND HUM FILTER | [#filters](https://xtm.wbsps.ca/#filters) | new; from [M401](https://github.com/WardBeckSystems/MODULES.METER.M401-Noise-Suppressor) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/m466s.rs) |
| **M462D McCURDY FILTER EQ155D** | THE McCURDY EQ155, WOODGRAIN: HF, LF, PRESENCE, 60 HZ REJ | [#filters](https://xtm.wbsps.ca/#filters) | new module | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/mccurdy.rs) |
| **M462N McCURDY FILTER EQ155A** | THE McCURDY EQ155, NAVY: HF, LF, PRESENCE, 60 HZ REJ | [#filters](https://xtm.wbsps.ca/#filters) | new module | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/mccurdy.rs) |
| **M462S McCURDY FILTER EQ150** | THE McCURDY EQ150: HF, PRES OR MLF, LF | [#filters](https://xtm.wbsps.ca/#filters) | new module | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/mccurdy.rs) |
| **M462T McCURDY FILTER EQ8991** | THE McCURDY EQ8991: HF, MID, LF ±10 | [#filters](https://xtm.wbsps.ca/#filters) | new module | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/mccurdy.rs) |
<!-- /made:top -->

The FILTERS bucket of the Ward-Beck XTM. It holds the Ward-Beck cut filters, equalisers and a noise reduction, as
inserts on the inputs of the router.

- The XTM shows it under **FILTERS → FILTERS**.
- The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) runs the DSP
  (`apps/inserts/src/racks.rs`, `/api/racks`).
- Use a cut filter first and an equaliser after it: the signal goes through the bucket from left to right.

| Module | Name | Face |
|---|---|---|
| **M464** | High Pass Low Pass Filter (1976\|9) | HF CUT and LF CUT, eleven positions each. Each has a key with a wire to its lamp. |
| **M404** | Hi-Lo Pass Equalizer (1968\|1) | HF CUT ×1K, the HI / BOTH / LO selector, LF CUT ×100 (with OFF), EQUALIZER ON (white key, amber lamp) |
| **M462** | Equalizer (1974\|7) | LF / MF / HF, shelf or bell, HI Q |
| **M462A** | Equalizer Module (1976\|9) | LF 50 / 150, swept MID with Q, HF 10k, DRIVE |
| **M462B** | Parametric EQ (1974\|7) | LF, LMF and HMF with Q, HF |
| **M402B** | Effects Equalizer (1970\|3) | HF, PRES on five frequencies, LF on four or OFF, LF CUT |
| **M466S** | Noise Reduction (face: M401 NOISE SUPPRESSOR) | REDUCTION, THLD, NR, RLS, LEARN, ADAPT, SMOOTH, HUM 50 / 60, a square VU |
| **M462D** | McCurdy Filter EQ155D (woodgrain) | HF, LF, presence with f, Q and LEVEL, 60 Hz Rej |
| **M462N** | McCurdy Filter EQ155A (navy) | The same equaliser as the M462D, a different face |
| **M462S** | McCurdy Filter EQ150 | HF, PRES or MLF, LF, 3 kHz / 6 kHz |
| **M462T** | McCurdy Filter EQ8991 | HF, MID, LF ±10 dB |

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

- M464 High Pass Low Pass Filter
- M462 Equalizer
- M404 Hi-Lo Pass Equalizer
- M462A Equalizer Module
- M462B Parametric EQ
- M402B Effects Equalizer
- M401 Noise Suppressor
- M462D McCURDY FILTER EQ155D
- M462N McCURDY FILTER EQ155A
- M462S McCURDY FILTER EQ150
- M462T McCURDY FILTER EQ8991

### M464 High Pass Low Pass Filter

#### What it is for

The M464 cuts the very low and the very high tones. Use it to remove rumble from a microphone or hiss from an old recording. The two cuts have their own knob and key.

#### How it works

The Audio Tap runs the M464 as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Filtered at the end; the source flow does not change. The LF CUT removes the tones below its frequency, and the HF CUT removes the tones above its frequency. Each cut falls 18 dB for each octave.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Filtered, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF CUT** | Sets the frequency above which the tones go away: 500 Hz to 15 kHz in 11 steps. It starts at 10 kHz. |
| 3 | **HF** | The red key puts the HF CUT in or out. It starts out. The lamp lights while it is in. |
| 4 | **LF CUT** | Sets the frequency below which the tones go away: 27 Hz to 4 kHz in 11 steps. It starts at 100 Hz. |
| 5 | **LF** | The red key puts the LF CUT in or out. It starts out. The lamp lights while it is in. |

#### How to remove rumble from a microphone

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push LF until its lamp lights.
3. Set LF CUT to 70.
4. At an M470W, pick the .Filtered flow at HEADPHONE and push LISTEN.
5. Turn LF CUT up step by step until the voice gets thin.
6. Turn LF CUT one step back.

**Result:** The rumble is away, and the voice keeps its body.

#### How to make a telephone sound

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push LF and HF until both lamps light.
3. Set LF CUT to 330.
4. Set HF CUT to 3k.

**Result:** Only the middle tones pass, as on a telephone line.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The knobs turn, but the sound does not change. | Both keys are out. The module starts so. | Push HF or LF until its lamp lights. |
| There is almost no sound. | LF CUT stands above HF CUT, and nothing passes between them. | Turn LF CUT down or HF CUT up. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M462 Equalizer

#### What it is for

The M462 changes the tone of a sound in three bands: high, middle and low. Use it to make a dull voice clear or to take a boom away.

#### How it works

The Audio Tap runs the M462 as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. Each band has a frequency knob and a gain knob. HF and LF work on all tones beyond their frequency, or on a band around it with BELL in. MF always works around its frequency.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF gain** | Sets the gain of the high band, from −15 to +15 dB. It starts at 0 dB. |
| 3 | **HF frequency** | Sets the frequency of the high band, from 1.6 to 24 kHz. It starts at 8 kHz. |
| 4 | **HF BELL** | The white key makes the high band work only around its frequency. It starts out. |
| 5 | **MF gain** | Sets the gain of the middle band, from −15 to +15 dB. It starts at 0 dB. |
| 6 | **MF frequency** | Sets the frequency of the middle band, from 0.4 to 5.4 kHz. It starts at 1.2 kHz. |
| 7 | **HI Q** | The white key makes the middle band narrow. It starts out, for a wide band. |
| 8 | **LF gain** | Sets the gain of the low band, from −15 to +15 dB. It starts at 0 dB. |
| 9 | **LF frequency** | Sets the frequency of the low band, from 25 to 400 Hz. It starts at 100 Hz. |
| 10 | **LF BELL** | The white key makes the low band work only around its frequency. It starts out. |
| 11 | **EQ** | The red key puts the equalizer in or out. It starts in, and its lamp lights. When it is out, the sound goes straight through. |

#### How to make a voice clearer

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push EQ until its lamp lights.
3. Set the MF frequency to 3 kHz.
4. Turn the MF gain up by 3 dB.
5. Turn the LF gain down until the voice does not boom.
6. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.

**Result:** The words in the .Equalized flow are easier to follow.

#### How to find and remove a bad tone

1. Push HI Q in.
2. Turn the MF gain up to +10 dB.
3. Turn the frequency knob slowly until the bad tone is loudest.
4. Turn the MF gain down below 0 until the tone is away.

**Result:** The bad tone is gone, and the tones beside it stay.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| A frequency knob turns, but nothing changes. | The gain of that band is 0 dB. | Turn the gain knob of the band away from 0. |
| The output distorts after a boost. | The boost makes the level too high for the next module. | Turn the gain down, or lower the level before this module. |
| The controls move, but the sound does not change. | You listen to the source flow, or EQ is out. | Pick the .Equalized flow at the listener, and push EQ until its lamp lights. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M404 Hi-Lo Pass Equalizer

#### What it is for

The M404 cuts the low tones, the high tones or both, with one switch for the choice. Use it to limit a sound to the band that you need.

#### How it works

The Audio Tap runs the M404 as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Filtered at the end; the source flow does not change. Each cut falls 18 dB for each octave. SECTION selects which cuts work.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Filtered, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF CUT** | Sets the frequency above which the tones go away, in kHz: 0.5 to 12, or OFF. It starts at OFF. |
| 3 | **SECTION** | Selects the cuts that work: HI for the high cut only, LO for the low cut only, or BOTH. It starts at BOTH. |
| 4 | **LF CUT** | Sets the frequency below which the tones go away, in hundreds of Hz: 0.7 to 50, or OFF. It starts at OFF. |
| 5 | **EQ** | The white key puts the module in or out. It starts in, and the amber lamp lights. When it is out, the sound goes straight through. |

#### How to remove rumble from a source

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push EQ until the amber lamp lights.
3. Set SECTION to BOTH.
4. Turn LF CUT from OFF to .7, then higher until the rumble is away.
5. At an M470W, pick the .Filtered flow at HEADPHONE and push LISTEN.

**Result:** The .Filtered flow has no rumble.

#### How to compare one cut with both cuts

1. Set HF CUT and LF CUT.
2. Set SECTION to HI and listen.
3. Set SECTION to LO and listen.
4. Set SECTION to BOTH.

**Result:** You hear what each cut does, and the two settings stay.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The LF CUT does nothing. | SECTION is at HI, or LF CUT is at OFF. | Set SECTION to BOTH and turn LF CUT away from OFF. |
| The module is in, but the sound does not change. | Both cuts start at OFF. | Turn HF CUT or LF CUT away from OFF. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M462A Equalizer Module

#### What it is for

The M462A changes the tone in three bands and can add the warm distortion of an amplifier. Use it to give a voice or an instrument more character.

#### How it works

The Audio Tap runs the M462A as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. The high band has two fixed frequencies, the middle band has a free one, and the low band has two fixed ones. OPAMP SAT adds soft distortion.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF 10k** | The white key sets the frequency of the high band: in for 10 kHz, out for 3 kHz. It starts in. |
| 3 | **HF gain** | Sets the gain of the high band, from −14 to +14 dB. It starts at 0 dB. |
| 4 | **OPAMP SAT** | Sets how much soft distortion the module adds, from 0 to 100 %. It starts at 20 %. |
| 5 | **MID frequency** | Sets the frequency of the middle band, from 200 Hz to 7 kHz. It starts at 1.2 kHz. |
| 6 | **MID gain** | Sets the gain of the middle band, from −14 to +14 dB. It starts at 0 dB. |
| 7 | **Q** | Sets the width of the middle band, from 0.6 to 2.5. It starts at 1.2. A higher value is narrower. |
| 8 | **LF 150** | The white key sets the frequency of the low band: in for 150 Hz, out for 50 Hz. It starts out. |
| 9 | **LF SHELF** | With this white key in, the low band works on all tones below its frequency. With it out, it works around the frequency. It starts in. |
| 10 | **LF gain** | Sets the gain of the low band, from −14 to +14 dB. It starts at 0 dB. |
| 11 | **EQ** | The red key puts the equalizer in or out. It starts in, and its lamp lights. When it is out, the sound goes straight through. This also removes the OPAMP SAT. |

#### How to give a voice body and air

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push EQ until its lamp lights.
3. Push HF 10k in and turn the HF gain up by 3 dB.
4. Push LF 150 in and turn the LF gain up by 2 dB.
5. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.

**Result:** The .Equalized voice is fuller and more open.

#### How to add warmth to a clean sound

1. Set the three gain knobs to 0.
2. Turn OPAMP SAT up from 20 % in small steps.
3. Push EQ out and in to compare.

**Result:** The sound gets denser as you turn OPAMP SAT up.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The sound is a little distorted with all gains at 0. | OPAMP SAT starts at 20 %. | Turn OPAMP SAT to 0 %. |
| The LF gain makes a hump and not more bass. | LF SHELF is out. | Push LF SHELF in. |
| The controls move, but the sound does not change. | You listen to the source flow, or EQ is out. | Pick the .Equalized flow at the listener, and push EQ until its lamp lights. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M462B Parametric EQ

#### What it is for

The M462B changes the tone in four bands with a free frequency for each. Use it when three bands are not enough, for example on a guest with a difficult voice.

#### How it works

The Audio Tap runs the M462B as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. HF and LF work on all tones beyond their frequency. HMF and LMF work around their frequency, with a width that you set. The output adds a small fixed amount of soft distortion.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF frequency** | Sets the frequency of the high band, from 3 to 16 kHz. It starts at 10 kHz. |
| 3 | **HF gain** | Sets the gain of the high band, from −14 to +14 dB. It starts at 0 dB. |
| 4 | **HMF frequency** | Sets the frequency of the high middle band, from 0.8 to 8 kHz. It starts at 3 kHz. |
| 5 | **HMF Q** | Sets the width of the band, from 0.5 to 3. It starts at 1.2. A higher value is narrower. |
| 6 | **HMF gain** | Sets the gain of the high middle band, from −14 to +14 dB. It starts at 0 dB. |
| 7 | **LMF frequency** | Sets the frequency of the low middle band, from 150 Hz to 2 kHz. It starts at 500 Hz. |
| 8 | **LMF Q** | Sets the width of the band, from 0.5 to 3. It starts at 1.2. |
| 9 | **LMF gain** | Sets the gain of the low middle band, from −14 to +14 dB. It starts at 0 dB. |
| 10 | **LF frequency** | Sets the frequency of the low band, from 30 to 400 Hz. It starts at 80 Hz. |
| 11 | **LF gain** | Sets the gain of the low band, from −14 to +14 dB. It starts at 0 dB. |
| 12 | **EQ** | The red key puts the equalizer in or out. It starts in, and its lamp lights. When it is out, the sound goes straight through. |

#### How to remove a boxy tone from a voice

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push EQ until its lamp lights.
3. Turn LMF Q to 3.
4. Turn the LMF gain up to +10 dB.
5. Turn the LMF frequency slowly until the boxy tone is loudest.
6. Turn the LMF gain below 0 until the voice sounds free.

**Result:** The boxy tone is gone from the .Equalized flow.

#### How to make words clearer

1. Set the HMF frequency to 3 kHz and HMF Q to 1.
2. Turn the HMF gain up by 2 to 4 dB.
3. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.
4. Turn the HF gain down when S sounds get sharp.

**Result:** The words are clearer, and the S sounds stay soft.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| A frequency or Q knob does nothing. | The gain of that band is 0 dB. | Turn the gain knob of the band away from 0. |
| The controls move, but the sound does not change. | You listen to the source flow, or EQ is out. | Pick the .Equalized flow at the listener, and push EQ until its lamp lights. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M402B Effects Equalizer

#### What it is for

The M402B changes the tone with switches. Each click is a fixed step, so you can write a setting down and set it again. Use it for effects and for quick repairs.

#### How it works

The Audio Tap runs the M402B as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. HF works on the tones above 5 kHz. PRES works around the frequency of its ring. LF works at the frequency of its ring, and LF CUT removes the tones below that same frequency.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF** | Sets the gain of the high tones. Left of 0 are boosts of 2 to 10 dB, right of 0 are cuts of 3 to 15 dB. It starts at 0. |
| 3 | **PRES ring** | Sets the frequency of the PRES band: 0.7, 1.4, 2.5, 3.4 or 5 kHz. It starts at 2.5 kHz. |
| 4 | **PRES** | Sets the gain of the PRES band, from −10 to +10 dB. It starts at 0. |
| 5 | **LF ring** | Sets the frequency of LF and LF CUT: 70, 100, 150 or 250 Hz, or OFF. It starts at 100 Hz. OFF puts both out. |
| 6 | **LF** | Sets the gain of the low tones. Left of 0 are boosts of 2 to 10 dB, right of 0 are cuts of 3 to 15 dB. It starts at 0. |
| 7 | **LF CUT** | The white key removes the tones below the frequency of the LF ring, 12 dB for each octave. It starts out. Its lamp lights while it is in. |

#### How to give a voice more presence

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Turn the PRES ring to 2.5.
3. Turn PRES to +4.
4. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.
5. Turn the PRES ring to 3.4 or 1.4 and compare.

**Result:** The voice comes forward in the .Equalized flow.

#### How to remove rumble below a voice

1. Turn the LF ring to 70.
2. Push LF CUT until its lamp lights.
3. Turn the LF ring to 100 when rumble is left.

**Result:** The rumble is gone, and the voice keeps its body.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| LF and LF CUT do nothing. | The LF ring is at OFF. | Turn the LF ring to a frequency. |
| A turn to the right makes the sound darker. | On HF and LF, the boosts are at the left and the cuts are at the right. | Turn the knob to the left of 0 for a boost. |
| The .Equalized flow sounds the same as the source. | All switches are at 0, and LF CUT is out. | Turn one of the switches away from 0. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- The module has no key to put it out. Set all switches to 0 and LF CUT out for a flat sound.

### M401 Noise Suppressor

#### What it is for

The M401 takes steady noise out of a sound: air conditioning, hiss or mains hum. Use it on a remote feed or an old recording.

#### How it works

The Audio Tap runs the M401 as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Denoised at the end; the source flow does not change. The module knows the noise from LEARN or follows it with ADAPT. In each narrow band it turns the sound down when only noise is there. HUM removes the mains tone and four harmonics apart from that. The output is late by 1024 samples, which is 21 ms at 48 kHz.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Denoised, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **12** | The amber lamp lights when more than 12 dB goes away. |
| 3 | **6** | The green lamp lights when more than 6 dB goes away. |
| 4 | **REDUCTION** | Sets the most that the module takes away, from 0 to 40 dB. It starts at 12 dB. |
| 5 | **NR** | The red key puts the noise reduction in or out. It starts in. The lamp above it lights when more than 3 dB goes away. |
| 6 | **RLS** | Sets how slowly the module closes after a sound, from 10 to 1000 ms. It starts at 100 ms. |
| 7 | **THLD** | Sets how far above the noise a sound must be to pass, from −10 to +20 dB. It starts at +6 dB. |
| 8 | **LEARN** | While this black key is in, the module measures the noise and reduces nothing. The amber lamp lights. Push it out to use the result. |
| 9 | **ADAPT** | The white key lets the module follow the noise all the time. It starts in. |
| 10 | **SMOOTH** | Makes the reduction more even between bands, from 0 to 100. It starts at 60. Turn it up when you hear small tones in the noise. |
| 11 | **VU meter** | Shows the level of the output. 0 VU is −20 dBFS. |
| 12 | **HUM** | The red key removes the mains tone and four harmonics. It starts out. It also works with NR out. The lamp lights while it is in. |
| 13 | **50/60** | Sets the mains frequency for HUM: in for 60 Hz, out for 50 Hz. It starts at 50 Hz. |

#### How to remove steady noise from a feed

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push NR in.
3. Wait until only the noise plays, then push LEARN in.
4. Wait some seconds, then push LEARN out.
5. Turn REDUCTION up until the noise is low enough.
6. Turn THLD down when quiet words disappear.

**Result:** The lamps 6 and 12 light in the pauses, and the .Denoised flow has less noise.

#### How to remove mains hum

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Set 50/60 to the mains of the place that sends.
3. Push HUM until its lamp lights.
4. Listen to the .Denoised flow.

**Result:** The hum and its harmonics are gone.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The noise does not go away. | LEARN is still in, and the module only measures. | Push LEARN out, and look that its lamp goes out. |
| The voice sounds hollow or under water. | REDUCTION or THLD is too high. | Turn REDUCTION down, turn THLD down, or turn SMOOTH up. |
| The hum stays. | 50/60 is at the wrong mains frequency. | Push 50/60 and listen again. |
| The sound is late against the picture. | The module needs 1024 samples to measure. | Delay the picture by the same time. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- The module has no key to put it out. Push NR and HUM out to stop both functions.

### M462D McCURDY FILTER EQ155D

#### What it is for

The M462D changes the tone of a sound with two switches and a presence band. It has a wood face and works the same as the M462N. Use it on a voice, a line or a programme.

#### How it works

The Audio Tap runs the M462D as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. HF and LF work in fixed steps on the high and the low tones. The presence band boosts or cuts around a frequency that you set. 60 Hz REJ takes out the mains tone.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF** | Sets the gain of the high tones. Left of 0 it cuts 3, 6, 9, 12 or 15 dB. Right of 0 it boosts 2, 4, 6, 8 or 10 dB. It starts at 0. |
| 3 | **LF** | Sets the gain of the low tones. Left of 0 it cuts 3, 6, 9, 12 or 15 dB. Right of 0 it boosts 2, 4, 6, 8 or 10 dB. It starts at 0. |
| 4 | **f** | Sets the frequency of the presence band, from 700 to 5000 Hz. It starts at 2000 Hz. |
| 5 | **Q** | Sets the width of the presence band, from MIN to MAX. It starts in the middle. MAX is the narrowest. |
| 6 | **LEVEL** | Sets how much the presence band boosts or cuts, from 0 to 10 dB. It starts at 0. |
| 7 | **+ / −** | The toggle sets the presence band: + for a boost, − for a cut. It starts at +. |
| 8 | **IN / OUT** | The toggle puts the equalizer in or out. It starts at IN, which is up. When it is out, the sound goes straight through. |
| 9 | **ON / OFF light** | Lights while the module has power. It does not show the position of IN / OUT. |
| 10 | **60 Hz REJ** | The toggle removes a narrow band at 60 Hz. It starts out. |

#### How to give a voice more presence

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Set IN / OUT up to IN.
3. Set + / − to +.
4. Turn f to 3000.
5. Turn LEVEL up to 4 dB.
6. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.

**Result:** The voice comes forward in the .Equalized flow.

#### How to cut a ringing tone

1. Set + / − to + and turn LEVEL up to 10.
2. Turn Q to MAX.
3. Turn f slowly until the ringing is loudest.
4. Set + / − to −.
5. Turn LEVEL down until only the ringing is away.

**Result:** The ringing tone is gone, and the rest of the sound stays.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| f and Q do nothing. | LEVEL is at 0. | Turn LEVEL up. |
| The light is on, but the equalizer does not work. | The light shows the power, and IN / OUT is at OUT. | Set IN / OUT up to IN. |
| A mains hum of 50 Hz stays. | 60 Hz REJ works only at 60 Hz. | Use HUM on an M401 with 50/60 out. |
| The light is out and nothing works. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- The boosts have steps of 2 dB, and the cuts have steps of 3 dB.

### M462N McCURDY FILTER EQ155A

#### What it is for

The M462N changes the tone of a sound with two switches and a presence band. It has a navy blue face and works the same as the M462D. Use it on a voice, a line or a programme.

#### How it works

The Audio Tap runs the M462N as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. HF and LF work in fixed steps on the high and the low tones. The presence band boosts or cuts around a frequency that you set. 60 Hz REJ takes out the mains tone.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF** | Sets the gain of the high tones. Left of 0 it cuts 3, 6, 9, 12 or 15 dB. Right of 0 it boosts 2, 4, 6, 8 or 10 dB. It starts at 0. |
| 3 | **LF** | Sets the gain of the low tones. Left of 0 it cuts 3, 6, 9, 12 or 15 dB. Right of 0 it boosts 2, 4, 6, 8 or 10 dB. It starts at 0. |
| 4 | **f** | Sets the frequency of the presence band, from 700 to 5000 Hz. It starts at 2000 Hz. |
| 5 | **Q** | Sets the width of the presence band, from MIN to MAX. It starts in the middle. MAX is the narrowest. |
| 6 | **LEVEL** | Sets how much the presence band boosts or cuts, from 0 to 10 dB. It starts at 0. |
| 7 | **+ / −** | The toggle sets the presence band: + for a boost, − for a cut. It starts at +. |
| 8 | **IN / OUT** | The toggle puts the equalizer in or out. It starts at IN, which is up. When it is out, the sound goes straight through. |
| 9 | **ON / OFF light** | Lights while the module has power. It does not show the position of IN / OUT. |
| 10 | **60 Hz REJ** | The toggle removes a narrow band at 60 Hz. It starts out. |

#### How to give a voice more presence

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Set IN / OUT up to IN.
3. Set + / − to +.
4. Turn f to 3000.
5. Turn LEVEL up to 4 dB.
6. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.

**Result:** The voice comes forward in the .Equalized flow.

#### How to cut a ringing tone

1. Set + / − to + and turn LEVEL up to 10.
2. Turn Q to MAX.
3. Turn f slowly until the ringing is loudest.
4. Set + / − to −.
5. Turn LEVEL down until only the ringing is away.

**Result:** The ringing tone is gone, and the rest of the sound stays.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| f and Q do nothing. | LEVEL is at 0. | Turn LEVEL up. |
| The light is on, but the equalizer does not work. | The light shows the power, and IN / OUT is at OUT. | Set IN / OUT up to IN. |
| A mains hum of 50 Hz stays. | 60 Hz REJ works only at 60 Hz. | Use HUM on an M401 with 50/60 out. |
| The light is out and nothing works. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- The boosts have steps of 2 dB, and the cuts have steps of 3 dB.

### M462S McCURDY FILTER EQ150

#### What it is for

The M462S changes the tone with three switches. The middle switch does two jobs: presence at the left, and more low tones at the right. Use it for quick tone changes on a line.

#### How it works

The Audio Tap runs the M462S as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. HF and LF work in fixed steps, 6 dB for each octave. PRES lifts a band at 3 or 6 kHz, and MLF lifts the tones below 100 Hz.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF** | Sets the gain of the high tones. Left of 0 it cuts 3, 6, 9, 12 or 15 dB. Right of 0 it boosts 2, 4, 6, 8 or 10 dB. It starts at 0. |
| 3 | **PRES / MLF** | Turned to the left, it boosts the presence by 2 to 8 dB. Turned to the right, it boosts the tones below 100 Hz by 2 to 8 dB. It starts at 0. |
| 4 | **3K Hz / 6K Hz** | The toggle sets the frequency of PRES. It starts at 3K Hz. It does not change MLF. |
| 5 | **LF** | Sets the gain of the low tones. Left of 0 it cuts 3, 6, 9, 12 or 15 dB. Right of 0 it boosts 2, 4, 6, 8 or 10 dB. It starts at 0. |
| 6 | **OUT / IN** | The toggle puts the module in or out. It starts at IN, which is right. When it is out, the sound goes straight through. |

#### How to make a voice clearer

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Set OUT / IN across to IN.
3. Set the presence toggle to 3K Hz.
4. Turn PRES / MLF two clicks to the left.
5. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.

**Result:** The words come forward in the .Equalized flow.

#### How to give a thin sound more weight

1. Turn PRES / MLF two clicks to the right.
2. Turn LF up one click when it needs more.
3. Set OUT / IN to OUT and to IN to compare.

**Result:** The sound has more low tones.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The toggle 3K Hz / 6K Hz does nothing. | PRES / MLF is at 0 or at the MLF side. | Turn PRES / MLF to the left of 0. |
| You need presence and MLF together. | One switch sets both, so only one works at a time. | Use PRES for the presence and LF for the low tones. |
| The switches turn, but the sound does not change. | OUT / IN is at OUT, or you listen to the source flow. | Set OUT / IN to IN, and pick the .Equalized flow at the listener. |
| Nothing on the face works. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- The module has no lamp. The position of OUT / IN shows if it is in.

### M462T McCURDY FILTER EQ8991

#### What it is for

The M462T changes the tone in three bands with equal steps of 2 dB. Use it when you want the same steps up and down in each band.

#### How it works

The Audio Tap runs the M462T as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Equalized at the end; the source flow does not change. HF works on the high tones, LF works on the low tones, and MID works around 6 or 3 kHz.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Equalized, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **HF** | Sets the gain of the high tones, from −10 to +10 dB in steps of 2 dB. It starts at OFF, which is 0. |
| 3 | **MID** | Sets the gain of the middle band, from −10 to +10 dB in steps of 2 dB. It starts at OFF. |
| 4 | **6KHz / 3KHz** | The green key sets the frequency of MID: out for 6 kHz, in for 3 kHz. It starts out. |
| 5 | **LF** | Sets the gain of the low tones, from −10 to +10 dB in steps of 2 dB. It starts at OFF. |
| 6 | **OUT / IN** | The red key puts the module in or out. It starts at IN. When it is out, the sound goes straight through. |

#### How to make a dull voice clear

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push the red key to IN.
3. Push the green key in for 3 kHz.
4. Turn MID to +4.
5. At an M470W, pick the .Equalized flow at HEADPHONE and push LISTEN.

**Result:** The voice is clearer in the .Equalized flow.

#### How to make a sharp recording softer

1. Push the green key out for 6 kHz.
2. Turn MID to −4.
3. Turn HF to −2 or lower.
4. Push the red key out and in to compare.

**Result:** The recording sounds softer in the high tones.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The green key does nothing. | MID is at OFF. | Turn MID away from OFF. |
| The knobs turn, but the sound does not change. | The red key is at OUT, or you listen to the source flow. | Push the red key to IN, and pick the .Equalized flow at the listener. |
| Nothing on the face works. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M464 High Pass Low Pass Filter" height="420">
<img src="docs/front-m462.png" alt="The front of the M462 Equalizer" height="420">
<img src="docs/front-m404.png" alt="The front of the M404 Hi-Lo Pass Equalizer" height="420">
<img src="docs/front-m462a.png" alt="The front of the M462A Equalizer Module" height="420">
<img src="docs/front-m462b.png" alt="The front of the M462B Parametric EQ" height="420">
<img src="docs/front-m402b.png" alt="The front of the M402B Effects Equalizer" height="420">
<img src="docs/front-m401.png" alt="The front of the M401 Noise Suppressor" height="420">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: FILTERS in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number M464 for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#filters](https://xtm.wbsps.ca/#filters), [#filters-2](https://xtm.wbsps.ca/#filters-2) and [#filters-3](https://xtm.wbsps.ca/#filters-3). The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) must run on the same computer.

**M464 High Pass Low Pass Filter**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH LF until its lamp lights.
5. TURN the green knob to cut more lows.
6. LISTEN to the .Filtered flow at an M470W.

**M462 Equalizer**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH EQ until its lamp lights.
5. TURN a small knob to pick the frequency.
6. TURN HF, MF or LF for the level.
7. LISTEN to the .Equalized flow at an M470W.

**M404 Hi-Lo Pass Equalizer**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH EQ until its lamp lights.
5. SET the middle knob to BOTH.
6. TURN LF CUT to cut the lows.
7. LISTEN to the .Filtered flow at an M470W.

**M462A Equalizer Module**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH EQ until its lamp lights.
5. TURN the left yellow knob for MID frequency.
6. TURN HF, MID or LF for the level.
7. LISTEN to the .Equalized flow at an M470W.

**M462B Parametric EQ**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH EQ until its lamp lights.
5. TURN a left knob to pick the frequency.
6. TURN the right knob for the level.
7. LISTEN to the .Equalized flow at an M470W.

**M402B Effects Equalizer**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. TURN the outer ring to pick the frequency.
5. TURN HF, PRES or LF for the level.
6. PUSH the LF key to cut the lows.
7. LISTEN to the .Equalized flow at an M470W.

**M401 Noise Suppressor**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH LEARN while only the noise plays.
5. PUSH LEARN again to use what it learned.
6. TURN REDUCTION to take away more noise.
7. WATCH 6 and 12 light: the noise drops.

**M462D McCURDY FILTER EQ155D**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET IN / OUT up to IN.
5. TURN HF or LF: 3 dB a click.
6. TURN f, Q and LEVEL for the presence.
7. LISTEN to the .Equalized flow at an M470W.

**M462N McCURDY FILTER EQ155A**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET IN / OUT up to IN.
5. TURN the yellow HF knob a click.
6. SET + / − down to cut the presence.
7. LISTEN to the .Equalized flow at an M470W.

**M462S McCURDY FILTER EQ150**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET OUT / IN across to IN.
5. TURN PRES left for presence, right for MLF.
6. SET 3K Hz / 6K Hz for the presence.
7. LISTEN to the .Equalized flow at an M470W.

**M462T McCURDY FILTER EQ8991**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH the red key to IN.
5. TURN a knob off OFF: cut or boost.
6. PUSH the green key: mid at 3 KHz.
7. LISTEN to the .Equalized flow at an M470W.
<!-- /made:use -->

The guide of each module is in [module.json](module.json). The output of one module can be the source of the next one:
pick it at RECEIVER. An M404, M462, M462A, M462B or M402B with each gain at 0 and each cut at OFF is ready: turn one knob
and listen.

**M462T (McCurdy EQ8991): published and chosen values.** McCurdy's 1972 console catalog (page 20) gives boost or cut of
10 dB in 2 dB steps, a 3 kHz or 6 kHz mid and equalizer in / out, and pictures the knobs with OFF at the bottom. No
document found so far gives the shelf frequencies or the Q (quality factor) of the mid. These are **chosen**: the HF
shelf read at 15 kHz and the LF shelf at 40 Hz (as the EQ155's boosts), and a mid Q of 1.

## Controls

| Control | What it does |
|---|---|
| RECEIVER | Below each module. Picks the MXL flow that the module takes (1 … 64 channels). The output of another module makes a chain. |
| Output | The module transmits `<source>.Filtered` (M464, M404) or `<source>.Equalized` (M462s). |
| Bars | One bar for each channel, in and out. |
| Keys | Latch (wink switches). |
| Knobs | Turn with a drag, the wheel or the arrow keys. A double-click sets the default. |
| Lamps | Light from the meters of the module. |
| Model number | Hold it (0.6 s): the module moves to the first place of the bucket. Its deep settings fill the rest: IN VU, PREAMP (GAIN, DRIVE, OUTPUT), the frequency response (WebAssembly, Ward-Beck-Plugin-Core `web-dsp`), SETTINGS, OUT VU. Hold it again, push CLOSE or push Escape to go back. |

Rest the pointer on a control to see its `/api/racks` call. Without the Tap, the modules show idle, with a note that
they need the Tap.

## Ins and outs

<!-- made:io -->
| Module |  | Flow | Channels | Rate |
|---|---|---|---|---|
| M464 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M464 | out | `wbs-rack-m464`, named `<source>.Filtered` | as the input | as the input |
| M462 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M462 | out | `wbs-rack-m462`, named `<source>.Equalized` | as the input | as the input |
| M404 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M404 | out | `wbs-rack-m404`, named `<source>.Filtered` | as the input | as the input |
| M462A | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M462A | out | `wbs-rack-m462a`, named `<source>.Equalized` | as the input | as the input |
| M462B | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M462B | out | `wbs-rack-m462b`, named `<source>.Equalized` | as the input | as the input |
| M402B | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M402B | out | `wbs-rack-m402b`, named `<source>.Equalized` | as the input | as the input |
| M466S | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M466S | out | `wbs-rack-m466s`, named `<source>.Denoised` | as the input | as the input |

Control by a protocol: each line of [Parameters](#parameters) has the same path in NMOS IS-12, NMOS IS-07 (a tally), Ember+ and SMPTE ST 2138. By RPC, `racks/m464/lf` is `GetRacksM464Lf` and `SetRacksM464Lf`; by OSC, the address `/racks/m464/lf`.
<!-- /made:io -->

## API

<!-- made:api -->
The Tap answers on `http://localhost:8467`. The inserts of this repo (`M464`, `M462`, `M404`, `M462A`, `M462B`, `M402B` and `M466S`) share one route; the example is the M464.

**`GET /api/racks`** gives each insert that runs: `{ "modules": […], "racks": { "<id>": { … } }, "max_channels": 64 }`. One entry of `racks`:

```json
{
  "id": "M464",
  "module": "M464",
  "on": true,
  "source": "wbs-flow-ref-tone",
  "source_label": "Ward-Beck POD-33 Precision Tone Flow (Float32 5.1)",
  "keyed": false,
  "key": "",
  "key_label": "",
  "key_dbfs": [],
  "key_db": 0,
  "channels": 6,
  "rate": 48000,
  "settings": {
    "lf_in": false,
    "lf": 3,
    "hf_in": false,
    "hf": 8,
    "lf_hz": 100,
    "hf_hz": 10000,
    "pre_gain_db": 0,
    "pre_drive": 0,
    "…": "2 more keys"
  },
  "…": "7 more keys",
  "in_dbfs": ["…"],
  "out_dbfs": ["…"]
}
```

**`POST /api/racks`** changes one module. The answer is its entry of `racks`.

```sh
curl -s localhost:8467/api/racks -d '{"id":"M464","source":"wbs-flow-ref-tone"}'   # the source
curl -s localhost:8467/api/racks -d '{"id":"M464","settings":{"lf":3}}'
curl -s localhost:8467/api/racks -d '{"id":"M464","on":false}'   # out: straight through
```
<!-- /made:api -->

The XTM's `src/modules/insert-rack.ts` sends the calls. This repo holds only the faces.

```
GET  /api/racks    {modules, racks}
POST /api/racks    the settings of one module (see src/audio/engine/racks.ts in the XTM)
```

## Parameters

<!-- made:params -->
<details>
<summary>M464: 11 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m464/on` | M464 · IN | bool | true, false | – | – | get, set |
| `racks/m464/lf_in` | M464 · LF IN | bool | true, false | – | – | get, set |
| `racks/m464/lf` | M464 · LF | number | 0 … 10 | – | – | get, set |
| `racks/m464/hf_in` | M464 · HF IN | bool | true, false | – | – | get, set |
| `racks/m464/hf` | M464 · HF | number | 0 … 10 | – | – | get, set |
| `racks/m464/lf_hz` | M464 · LF HZ | number | – | – | – | get, set |
| `racks/m464/hf_hz` | M464 · HF HZ | number | – | – | – | get, set |
| `racks/m464/pre_gain_db` | M464 · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m464/pre_drive` | M464 · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m464/out_drive` | M464 · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m464/out_db` | M464 · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M462: 15 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m462/on` | M462 · IN | bool | true, false | – | – | get, set |
| `racks/m462/eq_in` | M462 · EQ IN | bool | true, false | – | – | get, set |
| `racks/m462/lf_bell` | M462 · LF BELL | bool | true, false | – | – | get, set |
| `racks/m462/lf_hz` | M462 · LF HZ | number | 25 … 400 | – | – | get, set |
| `racks/m462/lf_gain_db` | M462 · LF GAIN DB | number | −15 … 15 | – | – | get, set |
| `racks/m462/mf_q_high` | M462 · MF Q HIGH | bool | true, false | – | – | get, set |
| `racks/m462/mf_hz` | M462 · MF HZ | number | 400 … 5400 | – | – | get, set |
| `racks/m462/mf_gain_db` | M462 · MF GAIN DB | number | −15 … 15 | – | – | get, set |
| `racks/m462/hf_bell` | M462 · HF BELL | bool | true, false | – | – | get, set |
| `racks/m462/hf_hz` | M462 · HF HZ | number | 1600 … 24000 | – | – | get, set |
| `racks/m462/hf_gain_db` | M462 · HF GAIN DB | number | −15 … 15 | – | – | get, set |
| `racks/m462/pre_gain_db` | M462 · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m462/pre_drive` | M462 · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m462/out_drive` | M462 · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m462/out_db` | M462 · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M404: 10 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m404/on` | M404 · IN | bool | true, false | – | – | get, set |
| `racks/m404/eq_on` | M404 · EQ ON | bool | true, false | – | – | get, set |
| `racks/m404/lf` | M404 · LF | number | 0 … 10 | – | – | get, set |
| `racks/m404/hf` | M404 · HF | number | 0 … 10 | – | – | get, set |
| `racks/m404/lf_hz` | M404 · LF HZ | number | – | – | – | get, set |
| `racks/m404/hf_hz` | M404 · HF HZ | number | – | – | – | get, set |
| `racks/m404/pre_gain_db` | M404 · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m404/pre_drive` | M404 · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m404/out_drive` | M404 · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m404/out_db` | M404 · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M462A: 15 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m462a/on` | M462A · IN | bool | true, false | – | – | get, set |
| `racks/m462a/eq_in` | M462A · EQ IN | bool | true, false | – | – | get, set |
| `racks/m462a/lf_gain_db` | M462A · LF GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462a/lf_150` | M462A · LF 150 | bool | true, false | – | – | get, set |
| `racks/m462a/lf_shelf` | M462A · LF SHELF | bool | true, false | – | – | get, set |
| `racks/m462a/mid_hz` | M462A · MID HZ | number | 200 … 7000 | – | – | get, set |
| `racks/m462a/mid_q` | M462A · MID Q | number | 0.6 … 2.5 | – | – | get, set |
| `racks/m462a/mid_gain_db` | M462A · MID GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462a/hf_gain_db` | M462A · HF GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462a/hf_10k` | M462A · HF 10K | bool | true, false | – | – | get, set |
| `racks/m462a/drive_pct` | M462A · DRIVE PCT | number | 0 … 100 | – | – | get, set |
| `racks/m462a/pre_gain_db` | M462A · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m462a/pre_drive` | M462A · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m462a/out_drive` | M462A · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m462a/out_db` | M462A · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M462B: 16 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m462b/on` | M462B · IN | bool | true, false | – | – | get, set |
| `racks/m462b/eq_in` | M462B · EQ IN | bool | true, false | – | – | get, set |
| `racks/m462b/lf_hz` | M462B · LF HZ | number | 30 … 400 | – | – | get, set |
| `racks/m462b/lf_gain_db` | M462B · LF GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462b/lmf_hz` | M462B · LMF HZ | number | 150 … 2000 | – | – | get, set |
| `racks/m462b/lmf_q` | M462B · LMF Q | number | 0.5 … 3 | – | – | get, set |
| `racks/m462b/lmf_gain_db` | M462B · LMF GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462b/hmf_hz` | M462B · HMF HZ | number | 800 … 8000 | – | – | get, set |
| `racks/m462b/hmf_q` | M462B · HMF Q | number | 0.5 … 3 | – | – | get, set |
| `racks/m462b/hmf_gain_db` | M462B · HMF GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462b/hf_hz` | M462B · HF HZ | number | 3000 … 16000 | – | – | get, set |
| `racks/m462b/hf_gain_db` | M462B · HF GAIN DB | number | −14 … 14 | – | – | get, set |
| `racks/m462b/pre_gain_db` | M462B · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m462b/pre_drive` | M462B · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m462b/out_drive` | M462B · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m462b/out_db` | M462B · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M402B: 16 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m402b/on` | M402B · IN | bool | true, false | – | – | get, set |
| `racks/m402b/hf` | M402B · HF | number | 0 … 10 | – | – | get, set |
| `racks/m402b/pres` | M402B · PRES | number | 0 … 10 | – | – | get, set |
| `racks/m402b/pres_f` | M402B · PRES F | number | 0 … 4 | – | – | get, set |
| `racks/m402b/lf` | M402B · LF | number | 0 … 10 | – | – | get, set |
| `racks/m402b/lf_f` | M402B · LF F | number | 0 … 4 | – | – | get, set |
| `racks/m402b/lf_cut` | M402B · LF CUT | bool | true, false | – | – | get, set |
| `racks/m402b/hf_db` | M402B · HF DB | number | – | – | – | get, set |
| `racks/m402b/pres_db` | M402B · PRES DB | number | – | – | – | get, set |
| `racks/m402b/pres_hz` | M402B · PRES HZ | number | – | – | – | get, set |
| `racks/m402b/lf_db` | M402B · LF DB | number | – | – | – | get, set |
| `racks/m402b/lf_hz` | M402B · LF HZ | number | – | – | – | get, set |
| `racks/m402b/pre_gain_db` | M402B · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m402b/pre_drive` | M402B · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m402b/out_drive` | M402B · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m402b/out_db` | M402B · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M466S: 15 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m466s/on` | M466S · IN | bool | true, false | – | – | get, set |
| `racks/m466s/insert` | M466S · INSERT | bool | true, false | – | – | get, set |
| `racks/m466s/nr` | M466S · NR | bool | true, false | – | – | get, set |
| `racks/m466s/learn` | M466S · LEARN | bool | true, false | – | – | get, set |
| `racks/m466s/adapt` | M466S · ADAPT | bool | true, false | – | – | get, set |
| `racks/m466s/hum` | M466S · HUM | bool | true, false | – | – | get, set |
| `racks/m466s/hum60` | M466S · HUM60 | bool | true, false | – | – | get, set |
| `racks/m466s/reduction_db` | M466S · REDUCTION DB | number | 0 … 40 | – | – | get, set |
| `racks/m466s/thld_db` | M466S · THLD DB | number | −10 … 20 | – | – | get, set |
| `racks/m466s/smooth` | M466S · SMOOTH | number | 0 … 100 | – | – | get, set |
| `racks/m466s/rls_ms` | M466S · RLS MS | number | 10 … 1000 | – | – | get, set |
| `racks/m466s/pre_gain_db` | M466S · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m466s/pre_drive` | M466S · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466s/out_drive` | M466S · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466s/out_db` | M466S · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

The same names, without `racks/<id>/`, are the keys of `settings` in `POST /api/racks` (`on` is beside them). A range that is not here is not stated by the registry; the DSP refuses a value that is out of its range and says why.

All of them, with their values now: `GET /api/params`.
<!-- /made:params -->

## Hooks and handles

<!-- made:hooks -->
### DSP and engine

Crate [`wbs-m464`](https://github.com/WardBeckSystems/MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `const LF_HZ: [f32; 11] = [27.0, 45.0, 70.0, 100.0, 150.0, 220.0, 330.0 …` (`dsp`) | SW1, LOW FREQUENCY CUT positions (Hz), as engraved on the panel. |
| `const HF_HZ: [f32; 11] = [500.0, 1000.0, 2000.0, 3000.0, 4000.0, 5000.0 …` (`dsp`) | SW2, HIGH FREQUENCY CUT positions (Hz). |
| `struct Settings` (`dsp`) | – |
| `struct M464` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M464`) | – |
| `fn set_sample_rate(&mut self, r: f32)` (`dsp`, `M464`) | – |
| `fn reset(&mut self)` (`dsp`, `M464`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M464`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M464`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M464`) | – |
| `fn response_db(&self, hz: f32) -> f32` (`dsp`, `M464`) | The overall response in dB at `hz` with the current settings. |
| `const MAX_CH: usize = 8` (`filter`) | – |
| `enum Kind` (`filter`) | – |
| `struct Cut` (`filter`) | – |
| `fn new(kind: Kind, hz: f32, rate: f32) -> Self` (`filter`, `Cut`) | – |
| `fn set(&mut self, kind: Kind, hz: f32, rate: f32)` (`filter`, `Cut`) | Corner `hz` (-3 dB), kept below Nyquist. |
| `fn reset(&mut self)` (`filter`, `Cut`) | – |
| `fn run(&mut self, ch: usize, x: f32) -> f32` (`filter`, `Cut`) | – |
| `fn ok(&mut self)` (`filter`, `Cut`) | Flush denormals and any blow-up once per block. |
| `fn response_db(&self, hz: f32, rate: f32) -> f32` (`filter`, `Cut`) | Magnitude in dB at `hz` (for tests and for drawing the curve). |

Crate [`wbs-m462`](https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `struct Settings` (`dsp`) | – |
| `struct M462` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M462`) | – |
| `fn set_sample_rate(&mut self, r: f32)` (`dsp`, `M462`) | – |
| `fn reset(&mut self)` (`dsp`, `M462`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M462`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M462`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M462`) | – |
| `const MAX_CH: usize = 16` (`eq`) | – |
| `enum Shape` (`eq`) | – |
| `struct Section` (`eq`) | One EQ section on every channel. |
| `fn set(&mut self, shape: Shape, hz: f32, q: f32, gain_db: f32, rate: f32)` (`eq`, `Section`) | RBJ cookbook coefficients; `q` is the bell's Q (shelves use slope 1). |
| `fn run(&mut self, ch: usize, x: f32) -> f32` (`eq`, `Section`) | Transposed direct form II, one sample on channel `ch`. |
| `fn reset(&mut self)` (`eq`, `Section`) | – |
| `fn ok(&mut self)` (`eq`, `Section`) | – |
| `fn saturate(x: f32, drive_pct: f32) -> f32` (`eq`) | The 4-126 op-amp front end: unity at low level, rounding off as it is driven (0 … 100 %). |

Crate [`wbs-m404`](https://github.com/WardBeckSystems/MODULES.FILTERS.M404-Equalizer/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `const LF_HZ: [f32; 11] = [0.0, 70.0, 100.0, 150.0, 250.0, 500.0, 1000.0 …` (`dsp`) | LOW FREQUENCY CUT (high pass) positions; position 0 is OFF. |
| `const HF_HZ: [f32; 11] = [500.0, 1000.0, 2000.0, 3000.0, 4000.0, 5000.0 …` (`dsp`) | HIGH FREQUENCY CUT (low pass) positions; position 10 is OFF. |
| `const LF_OFF: usize = 0` (`dsp`) | – |
| `const HF_OFF: usize = 10` (`dsp`) | – |
| `enum Mode` (`dsp`) | The selector: which sections are in. |
| `struct Settings` (`dsp`) | – |
| `struct M404` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M404`) | – |
| `fn set_sample_rate(&mut self, r: f32)` (`dsp`, `M404`) | – |
| `fn reset(&mut self)` (`dsp`, `M404`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M404`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M404`) | – |
| `fn active(&self) -> (bool, bool)` (`dsp`, `M404`) | (LF cut in, HF cut in) with the current switches. |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M404`) | – |
| `fn response_db(&self, hz: f32) -> f32` (`dsp`, `M404`) | – |
| `const MAX_CH: usize = 8` (`filter`) | – |
| `enum Kind` (`filter`) | – |
| `struct Cut` (`filter`) | – |
| `fn new(kind: Kind, hz: f32, rate: f32) -> Self` (`filter`, `Cut`) | – |
| `fn set(&mut self, kind: Kind, hz: f32, rate: f32)` (`filter`, `Cut`) | Corner `hz` (-3 dB), kept below Nyquist. |
| `fn reset(&mut self)` (`filter`, `Cut`) | – |
| `fn run(&mut self, ch: usize, x: f32) -> f32` (`filter`, `Cut`) | – |
| `fn ok(&mut self)` (`filter`, `Cut`) | Flush denormals and any blow-up once per block. |
| `fn response_db(&self, hz: f32, rate: f32) -> f32` (`filter`, `Cut`) | Magnitude in dB at `hz` (for tests and for drawing the curve). |

Crate [`wbs-m462a`](https://github.com/WardBeckSystems/MODULES.FILTERS.M462A-Equalizer-Module/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `struct Settings` (`dsp`) | – |
| `struct M462A` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M462A`) | – |
| `fn set_sample_rate(&mut self, r: f32)` (`dsp`, `M462A`) | – |
| `fn reset(&mut self)` (`dsp`, `M462A`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M462A`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M462A`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M462A`) | – |
| `const MAX_CH: usize = 16` (`eq`) | – |
| `enum Shape` (`eq`) | – |
| `struct Section` (`eq`) | One EQ section on every channel. |
| `fn set(&mut self, shape: Shape, hz: f32, q: f32, gain_db: f32, rate: f32)` (`eq`, `Section`) | RBJ cookbook coefficients; `q` is the bell's Q (shelves use slope 1). |
| `fn run(&mut self, ch: usize, x: f32) -> f32` (`eq`, `Section`) | Transposed direct form II, one sample on channel `ch`. |
| `fn reset(&mut self)` (`eq`, `Section`) | – |
| `fn ok(&mut self)` (`eq`, `Section`) | – |
| `fn saturate(x: f32, drive_pct: f32) -> f32` (`eq`) | The 4-126 op-amp front end: unity at low level, rounding off as it is driven (0 … 100 %). |

Crate [`wbs-m462b`](https://github.com/WardBeckSystems/MODULES.FILTERS.M462B-Equalizer-Module/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `struct Settings` (`dsp`) | – |
| `struct M462B` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M462B`) | – |
| `fn set_sample_rate(&mut self, r: f32)` (`dsp`, `M462B`) | – |
| `fn reset(&mut self)` (`dsp`, `M462B`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M462B`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M462B`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M462B`) | – |
| `const MAX_CH: usize = 16` (`eq`) | – |
| `enum Shape` (`eq`) | – |
| `struct Section` (`eq`) | One EQ section on every channel. |
| `fn set(&mut self, shape: Shape, hz: f32, q: f32, gain_db: f32, rate: f32)` (`eq`, `Section`) | RBJ cookbook coefficients; `q` is the bell's Q (shelves use slope 1). |
| `fn run(&mut self, ch: usize, x: f32) -> f32` (`eq`, `Section`) | Transposed direct form II, one sample on channel `ch`. |
| `fn reset(&mut self)` (`eq`, `Section`) | – |
| `fn ok(&mut self)` (`eq`, `Section`) | – |
| `fn saturate(x: f32, drive_pct: f32) -> f32` (`eq`) | The 4-126 op-amp front end: unity at low level, rounding off as it is driven (0 … 100 %). |

Crate [`wbs-m402b`](https://github.com/WardBeckSystems/MODULES.FILTERS.M402B-Effects-Equalizer/tree/main/SOFTWARE/plugin/src). The code states no latency.

<details>
<summary>25 public items</summary>

| Public item | What it does |
|---|---|
| `const HF_LF_DB: [f32; 11] = [10.0, 8.0, 6.0, 4.0, 2.0, 0.0, -3.0, -6.0 …` (`dsp`) | HF and LF switch positions, left to right: their dB (boost to the left of 0, cut to the right) |
| `const PRES_DB: [f32; 11] = [10.0, 8.0, 6.0, 4.0, 2.0, 0.0, -2.0, -4.0, -6.0 …` (`dsp`) | PRES switch positions, left to right |
| `const PRES_HZ: [f32; 5] = [5000.0, 3400.0, 2500.0, 1400.0, 700.0]` (`dsp`) | PRES bar knob, clockwise |
| `const LF_HZ: [f32; 4] = [250.0, 150.0, 100.0, 70.0]` (`dsp`) | LF bar knob, clockwise; the fifth position is OFF |
| `const LF_OFF: usize = 4` (`dsp`) | – |
| `const HF_HZ: f32 = 5000.0` (`dsp`) | the HF shelf's turnover |
| `const PRES_Q: f32 = 1.0` (`dsp`) | – |
| `struct Settings` (`dsp`) | – |
| `fn clamped(self) -> Self` (`dsp`, `Settings`) | every switch inside its travel |
| `struct M402B` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M402B`) | – |
| `fn set_sample_rate(&mut self, r: f32)` (`dsp`, `M402B`) | – |
| `fn reset(&mut self)` (`dsp`, `M402B`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M402B`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M402B`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M402B`) | – |
| `const MAX_CH: usize = 16` (`eq`) | – |
| `enum Shape` (`eq`) | – |
| `struct Section` (`eq`) | One EQ section on every channel. |
| `fn set(&mut self, shape: Shape, hz: f32, q: f32, gain_db: f32, rate: f32)` (`eq`, `Section`) | RBJ cookbook coefficients; `q` is the bell's Q (shelves use slope 1). |
| `fn run(&mut self, ch: usize, x: f32) -> f32` (`eq`, `Section`) | Transposed direct form II, one sample on channel `ch`. |
| `fn off(&mut self)` (`eq`, `Section`) | Straight through (a section switched out). |
| `fn reset(&mut self)` (`eq`, `Section`) | – |
| `fn ok(&mut self)` (`eq`, `Section`) | – |
| `fn saturate(x: f32, drive_pct: f32) -> f32` (`eq`) | The 4-126 op-amp front end: unity at low level, rounding off as it is driven (0 … 100 %). |

</details>

Crate [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/m466s.rs). The code states no latency.

| Public item | What it does |
|---|---|
| `struct Settings` (`m466s`) | – |
| `struct M466S` (`m466s`) | – |
| `fn new(rate: f32) -> M466S` (`m466s`, `M466S`) | – |
| `fn set_sample_rate(&mut self, rate: f32)` (`m466s`, `M466S`) | – |
| `fn settings(&self) -> Settings` (`m466s`, `M466S`) | – |
| `fn set(&mut self, s: Settings)` (`m466s`, `M466S`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`m466s`, `M466S`) | – |
| `struct Insert` (`m466s`) | – |

Insert id: `M464`, `M462`, `M404`, `M462A`, `M462B`, `M402B` and `M466S`, in the list `MODULES` of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). Each one has the same hooks there (`Dsp`): `process`, `settings`, `set`, `meters`.

### Face

<details>
<summary>36 exports</summary>

| Export | File | What it is |
|---|---|---|
| `const M402B` | [web/M402B.ts](web/M402B.ts) | The M402B face. |
| `const M404` | [web/M404.ts](web/M404.ts) | The M404 face. |
| `const M462` | [web/M462.ts](web/M462.ts) | The M462 face. |
| `const M462A` | [web/M462A.ts](web/M462A.ts) | The M462A face. |
| `const M462B` | [web/M462B.ts](web/M462B.ts) | The M462B face. |
| `const M464` | [web/M464.ts](web/M464.ts) | The M464 face. |
| `const M466S` | [web/M466S.ts](web/M466S.ts) | The M466S face. |
| `const M462N` | [web/McCurdy.ts](web/McCurdy.ts) | The McCurdy EQ155A (navy). |
| `const M462D` | [web/McCurdy.ts](web/McCurdy.ts) | The McCurdy EQ155D (woodgrain). |
| `const M462S` | [web/McCurdy.ts](web/McCurdy.ts) | The McCurdy EQ150 (silver, blue silk-screen). |
| `const M462T` | [web/McCurdy.ts](web/McCurdy.ts) | The McCurdy EQ8991 three-band (navy). |
| `const MCCURDY_FACES` | [web/McCurdy.ts](web/McCurdy.ts) | The McCurdy filters' bucket, ten modules wide: three EQ155D, three EQ155A, two EQ150, two three-band filters. |
| `const FILTER_FACES` | [web/index.ts](web/index.ts) | All the faces of the FILTERS bucket, in bucket order. |
| `class FiltersView` | [web/index.ts](web/index.ts) | The FILTERS view. |
| `const frequencyLegends` | [web/kit.ts](web/kit.ts) | Gives the legends of a list of frequencies in hertz (1000 → "1k"); position `off` reads "OFF". |
| `const cut` | [web/kit.ts](web/kit.ts) | Makes an eleven-position cut switch, drawn as its knob. |
| `const IN_AT` | [web/kit.ts](web/kit.ts) | The height of the IN row as a fraction of the panel, from the top. |
| `const inRowHeight` | [web/kit.ts](web/kit.ts) | Gives the height in millimetres of the IN row on panel `panel`. |
| `const equaliserKeyName` | [web/kit.ts](web/kit.ts) | Writes `EQ` letter over letter, to the left of the key at `keyAcross`. |
| `const keyName` | [web/kit.ts](web/kit.ts) | Writes the short name `name` of a module letter over letter beside its on key at `at` (left of it, or `right`), the gap `gap` millimetres from the key's … |
| `const inRow` | [web/kit.ts](web/kit.ts) | Makes the IN row of a panel `panelWidth` millimetres wide: `EQ`, the key, a wire, and the lamp. |
| `const V462` | [web/kit.ts](web/kit.ts) | The scales of the M462 (702 units) and of the M462A / M462B (770 units). |
| `const pluginAt` | [web/kit.ts](web/kit.ts) | Changes plugin units (`across`, `down`) to panel millimetres (across, then up). |
| `const along` | [web/kit.ts](web/kit.ts) | Gives the value at place `place` (0 … 1) along the travel of a knob. |
| `const pluginKnob` | [web/kit.ts](web/kit.ts) | Makes a knob at plugin units, large or small, with its scale at places along the travel. |
| `const pluginPush` | [web/kit.ts](web/kit.ts) | Makes a push key at plugin units. |
| `const pluginText` | [web/kit.ts](web/kit.ts) | Makes a text at plugin units, with its size in plugin units. |
| `const pluginWire` | [web/kit.ts](web/kit.ts) | Makes a wire between two points in plugin units. |
| `const DROP` | [web/kit.ts](web/kit.ts) | The drop of an elbow, in plugin units: from the frequency control (50) to the gain knob (126). |
| `const pluginElbow` | [web/kit.ts](web/kit.ts) | Makes the wire from a frequency control to its gain knob: across, then 90° down to the name of the band, which stands at the 0 of the gain knob, in place of the figure. |
| `const gains` | [web/kit.ts](web/kit.ts) | Gives `gainCount` gain positions, `pitch` apart, from `first`. |
| `const GAIN14` | [web/kit.ts](web/kit.ts) | The scale legends of a ±14 decibels gain knob. |
| `const decibelRange` | [web/kit.ts](web/kit.ts) | Gives a gain range of ±`most` decibels in 0.5 decibels steps. |
| `const frequencyRange` | [web/kit.ts](web/kit.ts) | Gives a log frequency range in hertz. |
| `const HIGH_FREQUENCY_AT` | [web/kit.ts](web/kit.ts) | The heights of the high and low frequency gains, as fractions of the panel from the top. |
| `const downAt` | [web/kit.ts](web/kit.ts) | Changes a fraction `fraction` of the way down panel `panel` to plugin down units. |

</details>

The bucket shell of the XTM (`src/modules/insert-rack.ts`) draws the panel and puts `data-ir-mod="<id>"` and `data-ir-key="<setting>"` on each control. The settings on this face: `hf`, `hf_in`, `lf`, `lf_in`, `hf_bell`, `hf_gain_db`, `hf_hz`, `mf_q_high`, `mf_gain_db`, `mf_hz`, `lf_bell`, `lf_gain_db`, `lf_hz`, `eq_in`, `mode`, `eq_on`, `hf_10k`, `mid_hz`, `mid_gain_db`, `mid_q`, `lf_150`, `lf_shelf`, `drive_pct`, `hmf_q`, `hmf_hz`, `hmf_gain_db`, `lmf_q`, `lmf_hz`, `lmf_gain_db`, `pres_f`, `pres`, `lf_f`, `lf_cut`, `reduction_db`, `nr`, `rls_ms`, `thld_db`, `learn`, `adapt`, `smooth`, `hum`, `hum60`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
In `Cargo.toml`:

```toml
[dependencies]
wbs-m462 = { git = "https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module", default-features = false }
```

The example [docs/example.rs](docs/example.rs):

```rust
use wbs_m462::dsp::{Settings, M462};

fn root_mean_square(samples: &[f32]) -> f32 {
    (samples.iter().map(|sample| sample * sample).sum::<f32>() / samples.len() as f32).sqrt()
}

fn main() {
    let mut equaliser = M462::new(48_000.0);
    equaliser.set(Settings { hf_bell: true, hf_hz: 8_000.0, hf_gain_db: 6.0, ..Settings::default() });
    let mut tone: Vec<f32> = (0..48_000).map(|sample_index| 0.1 * (sample_index as f32 * std::f32::consts::PI / 3.0).sin()).collect(); // 8 kilohertz
    let before = root_mean_square(&tone);
    equaliser.process(&mut [&mut tone]);
    println!("{:+.1} dB", 20.0 * (root_mean_square(&tone) / before).log10()); // +6.0 decibels
}
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a crate**: the DSP is [`wbs-m464`](https://github.com/WardBeckSystems/MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter/tree/main/SOFTWARE/plugin/src), [`wbs-m462`](https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module/tree/main/SOFTWARE/plugin/src), [`wbs-m404`](https://github.com/WardBeckSystems/MODULES.FILTERS.M404-Equalizer/tree/main/SOFTWARE/plugin/src), [`wbs-m462a`](https://github.com/WardBeckSystems/MODULES.FILTERS.M462A-Equalizer-Module/tree/main/SOFTWARE/plugin/src), [`wbs-m462b`](https://github.com/WardBeckSystems/MODULES.FILTERS.M462B-Equalizer-Module/tree/main/SOFTWARE/plugin/src), [`wbs-m402b`](https://github.com/WardBeckSystems/MODULES.FILTERS.M402B-Effects-Equalizer/tree/main/SOFTWARE/plugin/src) and [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/src/mccurdy.rs), in repos of their own.
- **As an insert**: `M464`, `M462`, `M404`, `M462A`, `M462B`, `M402B` and `M466S` are ids of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). The Audio Tap runs it on any flow (`/api/racks`), and the same DSP runs in a browser as WebAssembly ([`web-dsp`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/web-dsp)).
- **As a plugin**: `M466S` is in the bundle `wbs-modules` (VST3, CLAP): `cargo xtask bundle wbs-modules --release` in [Ward-Beck-Plugin-Core](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core).
- **As a plugin** (VST3, CLAP, standalone): [MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter](https://github.com/WardBeckSystems/MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter/releases/latest), [MODULES.FILTERS.M462-Equalizer-Module](https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module/releases/latest), [MODULES.FILTERS.M404-Equalizer](https://github.com/WardBeckSystems/MODULES.FILTERS.M404-Equalizer/releases/latest), [MODULES.FILTERS.M462A-Equalizer-Module](https://github.com/WardBeckSystems/MODULES.FILTERS.M462A-Equalizer-Module/releases/latest), [MODULES.FILTERS.M462B-Equalizer-Module](https://github.com/WardBeckSystems/MODULES.FILTERS.M462B-Equalizer-Module/releases/latest), [MODULES.FILTERS.M402B-Effects-Equalizer](https://github.com/WardBeckSystems/MODULES.FILTERS.M402B-Effects-Equalizer/releases/latest).
- **As a face**: the XTM mounts this repo as `Filters.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/views/data-stream-view.ts`):

  ```ts
  import { FILTER_FACES } from '../../Filters.WBSps.ca/web';
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

This repo holds only faces. The DSP of each module is a crate of its own:

| Face | Crate | Repo |
|---|---|---|
| M464 | `wbs-m464` | [MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter](https://github.com/WardBeckSystems/MODULES.FILTERS.M464-High-Pass-Low-Pass-Filter/tree/main/SOFTWARE/plugin) |
| M404 | `wbs-m404` | [MODULES.FILTERS.M404-Equalizer](https://github.com/WardBeckSystems/MODULES.FILTERS.M404-Equalizer/tree/main/SOFTWARE/plugin) |
| M462 | `wbs-m462` | [MODULES.FILTERS.M462-Equalizer-Module](https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module/tree/main/SOFTWARE/plugin) |
| M462A | `wbs-m462a` | [MODULES.FILTERS.M462A-Equalizer-Module](https://github.com/WardBeckSystems/MODULES.FILTERS.M462A-Equalizer-Module/tree/main/SOFTWARE/plugin) |
| M462B | `wbs-m462b` | [MODULES.FILTERS.M462B-Equalizer-Module](https://github.com/WardBeckSystems/MODULES.FILTERS.M462B-Equalizer-Module/tree/main/SOFTWARE/plugin) |
| M402B | `wbs-m402b` | [MODULES.FILTERS.M402B-Effects-Equalizer](https://github.com/WardBeckSystems/MODULES.FILTERS.M402B-Effects-Equalizer/tree/main/SOFTWARE/plugin) |
| M401 (insert id M466S) | `wbs-inserts` | [Ward-Beck-Plugin-Core](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts) |

`kit.ts` holds the parts for a new filter face: the cut switch, the IN row and the elbow wires.

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs Filters.WBSps.ca
```
<!-- /made:test -->

[TEST.md](TEST.md) holds the test procedure and the link check.

## Buckets

| Bucket | Modules |
|---|---|
| 1 | Four pairs M464 + M462, then two M466S |
| 2 | Four pairs M404 + M462A, then two M462B |
| 3 | Four pairs M404 + M402B, then two M466S |
| 6 | Three M462D, three M462N, two M462S, two M462T |

Buckets 4 and 5 hold modules of other repositories. The XTM file `src/views/filters-view.ts` puts all buckets together.

## The faces

- The M464 and the M404 come from the hole traces and the drawings of their repos.
- The M462, M462A and M462B copy their VST3 / CLAP faces. A square elbow wire goes from the frequency of each band
  to its gain knob. The name of the band is in the wire, at the 0 of the gain knob. The gains
  are on the right. The Qs are below their frequencies.
- The M402B follows the 400-series style guide: concentric switches with a winged frequency ring.

## Files

| File | Job |
|---|---|
| `web/index.ts` | Buckets 1 to 3 (`FILTER_FACES`) |
| `web/kit.ts` | The panel parts that the faces share: cut switches, the IN row, plugin units to mm, elbows, gain ranges |
| `web/M464.ts` | The M464 face |
| `web/M404.ts` | The M404 face |
| `web/M462.ts` | The M462 face |
| `web/M462A.ts` | The M462A face |
| `web/M462B.ts` | The M462B face |
| `web/M402B.ts` | The M402B face |
| `web/M466S.ts` | The M466S face (M401 on the panel) |
| `web/McCurdy.ts` | The four McCurdy faces and `MCCURDY_FACES` (bucket 6) |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` checks |

The XTM's `src/modules/insert-rack.ts` draws and controls the faces. `src/modules/deep-panel.ts` draws the deep
settings. The M466S gets `across` from the shell (`src/modules/insert-kit.ts`). Other racks get the M462, M462A,
M462B and `inRowHeight` from the shell (`src/modules/insert-faces.ts`, `src/modules/insert-kit.ts`).

## MIDI (Musical Instrument Digital Interface) 2.0

See [midi/README.md](midi/README.md) and `midi/profile.json`. The profile is a draft and a generator writes it. This profile lists the parameters of all inserts (`racks`), not only the filters.

## Install and deploy

This repository holds only faces. They ship with the XTM. The owner of the site deploys it with `python3 deploy.py` in the XTM.

The DSP runs in the Audio Tap (see "Reuse it"). The installers of the Tap include it. A change of a DSP crate goes into
the Tap only when the Tap builds with the new version of that crate.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
