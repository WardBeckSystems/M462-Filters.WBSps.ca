# MIDI 2.0 profile: Filters.WBSps.ca

Draft, under the development manufacturer identifier 7D. Written by `midi2_profiles.py` of the site building tools; do not edit by hand.

## Profile messages (universal System Exclusive sub-ID 2)

| Sub-ID | Message |
|---|---|
| `20` | Profile Inquiry |
| `21` | Reply to Profile Inquiry |
| `22` | Set Profile On |
| `23` | Set Profile Off |
| `24` | Profile Enabled Report |
| `25` | Profile Disabled Report |

## racks (bucket CONTROL, 19)

Profile `7D 00 00 13 01`. Resources: ResourceList, DeviceInfo, X-State, X-ParameterList, X-Blocks.

The order is that of every control protocol of the Tap: the inputs, then the named parameters, then bare numbered controls.

### Inputs (source connected, signal state, level)

| Parameter | Kind |
|---|---|
| `inputs/racks/mNb-read-N/source` | text |
| `inputs/racks/mNb-read-N/state` | enum |
| `inputs/racks/mNb-read-N/level_db` | number |
| `inputs/racks/mN-read-N/source` | text |
| `inputs/racks/mN-read-N/state` | enum |
| `inputs/racks/mN-read-N/level_db` | number |
| `inputs/racks/mNf-read-N/source` | text |
| `inputs/racks/mNf-read-N/state` | enum |
| `inputs/racks/mNf-read-N/level_db` | number |
| `inputs/racks/mNa-read-N/source` | text |
| `inputs/racks/mNa-read-N/state` | enum |
| `inputs/racks/mNa-read-N/level_db` | number |
| `inputs/racks/mNb_N-read-N/source` | text |
| `inputs/racks/mNb_N-read-N/state` | enum |
| `inputs/racks/mNb_N-read-N/level_db` | number |
| `inputs/racks/mNd-read-N/source` | text |
| `inputs/racks/mNd-read-N/state` | enum |
| `inputs/racks/mNd-read-N/level_db` | number |
| `inputs/racks/mNn-read-N/source` | text |
| `inputs/racks/mNn-read-N/state` | enum |
| `inputs/racks/mNn-read-N/level_db` | number |
| `inputs/racks/mNp-read-N/source` | text |
| `inputs/racks/mNp-read-N/state` | enum |
| `inputs/racks/mNp-read-N/level_db` | number |
| `inputs/racks/mNs-read-N/source` | text |
| `inputs/racks/mNs-read-N/state` | enum |
| `inputs/racks/mNs-read-N/level_db` | number |
| `inputs/racks/mNt-read-N/source` | text |
| `inputs/racks/mNt-read-N/state` | enum |
| `inputs/racks/mNt-read-N/level_db` | number |
| `inputs/racks/mNv-read-N/source` | text |
| `inputs/racks/mNv-read-N/state` | enum |
| `inputs/racks/mNv-read-N/level_db` | number |

### Parameters

| Parameter | Kind |
|---|---|
| `racks/m402b/hf` | number |
| `racks/m402b/hf_db` | number |
| `racks/m402b/lf` | number |
| `racks/m402b/lf_cut` | bool |
| `racks/m402b/lf_db` | number |
| `racks/m402b/lf_f` | number |
| `racks/m402b/lf_hz` | number |
| `racks/m402b/on` | bool |
| `racks/m402b/out_db` | number |
| `racks/m402b/out_drive` | number |
| `racks/m402b/pre_drive` | number |
| `racks/m402b/pre_gain_db` | number |
| `racks/m402b/pres` | number |
| `racks/m402b/pres_db` | number |
| `racks/m402b/pres_f` | number |
| `racks/m402b/pres_hz` | number |
| `racks/m404/eq_on` | bool |
| `racks/m404/hf` | number |
| `racks/m404/hf_hz` | number |
| `racks/m404/lf` | number |
| `racks/m404/lf_hz` | number |
| `racks/m404/mode` | enum |
| `racks/m404/on` | bool |
| `racks/m404/out_db` | number |
| `racks/m404/out_drive` | number |
| `racks/m404/pre_drive` | number |
| `racks/m404/pre_gain_db` | number |
| `racks/m404f/beta` | number |
| `racks/m404f/delay_ms` | number |
| `racks/m404f/gain_db` | number |
| `racks/m404f/hz` | number |
| `racks/m404f/insert` | bool |
| `racks/m404f/latency_ms` | number |
| `racks/m404f/on` | bool |
| `racks/m404f/out_db` | number |
| `racks/m404f/out_drive` | number |
| `racks/m404f/pre_drive` | number |
| `racks/m404f/pre_gain_db` | number |
| `racks/m404f/running` | number |
| `racks/m404f/taps` | number |
| `racks/m404f/type` | enum |
| `racks/m462/eq_in` | bool |
| `racks/m462/hf_bell` | bool |
| `racks/m462/hf_gain_db` | number |
| `racks/m462/hf_hz` | number |
| `racks/m462/lf_bell` | bool |
| `racks/m462/lf_gain_db` | number |
| `racks/m462/lf_hz` | number |
| `racks/m462/mf_gain_db` | number |
| `racks/m462/mf_hz` | number |
| `racks/m462/mf_q_high` | bool |
| `racks/m462/on` | bool |
| `racks/m462/out_db` | number |
| `racks/m462/out_drive` | number |
| `racks/m462/pre_drive` | number |
| `racks/m462/pre_gain_db` | number |
| `racks/m462a/drive_pct` | number |
| `racks/m462a/eq_in` | bool |
| `racks/m462a/hf_10k` | bool |
| `racks/m462a/hf_gain_db` | number |
| `racks/m462a/lf_150` | bool |
| `racks/m462a/lf_gain_db` | number |
| `racks/m462a/lf_shelf` | bool |
| `racks/m462a/mid_gain_db` | number |
| `racks/m462a/mid_hz` | number |
| `racks/m462a/mid_q` | number |
| `racks/m462a/on` | bool |
| `racks/m462a/out_db` | number |
| `racks/m462a/out_drive` | number |
| `racks/m462a/pre_drive` | number |
| `racks/m462a/pre_gain_db` | number |
| `racks/m462b/eq_in` | bool |
| `racks/m462b/hf_gain_db` | number |
| `racks/m462b/hf_hz` | number |
| `racks/m462b/hmf_gain_db` | number |
| `racks/m462b/hmf_hz` | number |
| `racks/m462b/hmf_q` | number |
| `racks/m462b/lf_gain_db` | number |
| `racks/m462b/lf_hz` | number |
| `racks/m462b/lmf_gain_db` | number |
| `racks/m462b/lmf_hz` | number |
| `racks/m462b/lmf_q` | number |
| `racks/m462b/on` | bool |
| `racks/m462b/out_db` | number |
| `racks/m462b/out_drive` | number |
| `racks/m462b/pre_drive` | number |
| `racks/m462b/pre_gain_db` | number |
| `racks/m462d/high_decibels` | number |
| `racks/m462d/high_step` | number |
| `racks/m462d/hum_reject` | bool |
| `racks/m462d/insert` | bool |
| `racks/m462d/low_decibels` | number |
| `racks/m462d/low_step` | number |
| `racks/m462d/on` | bool |
| `racks/m462d/out_db` | number |
| `racks/m462d/out_drive` | number |
| `racks/m462d/pre_drive` | number |
| `racks/m462d/pre_gain_db` | number |
| `racks/m462d/presence_boost` | bool |
| `racks/m462d/presence_frequency` | number |
| `racks/m462d/presence_level` | number |
| `racks/m462d/presence_quality` | number |
| `racks/m462d/quality` | number |
| `racks/m462n/high_decibels` | number |
| `racks/m462n/high_step` | number |
| `racks/m462n/hum_reject` | bool |
| `racks/m462n/insert` | bool |
| `racks/m462n/low_decibels` | number |
| `racks/m462n/low_step` | number |
| `racks/m462n/on` | bool |
| `racks/m462n/out_db` | number |
| `racks/m462n/out_drive` | number |
| `racks/m462n/pre_drive` | number |
| `racks/m462n/pre_gain_db` | number |
| `racks/m462n/presence_boost` | bool |
| `racks/m462n/presence_frequency` | number |
| `racks/m462n/presence_level` | number |
| `racks/m462n/presence_quality` | number |
| `racks/m462n/quality` | number |
| `racks/m462p/gain_db` | number |
| `racks/m462p/hz` | number |
| `racks/m462p/insert` | bool |
| `racks/m462p/on` | bool |
| `racks/m462p/out_db` | number |
| `racks/m462p/out_drive` | number |
| `racks/m462p/pre_drive` | number |
| `racks/m462p/pre_gain_db` | number |
| `racks/m462p/q` | number |
| `racks/m462p/sel` | number |
| `racks/m462s/high_decibels` | number |
| `racks/m462s/high_step` | number |
| `racks/m462s/insert` | bool |
| `racks/m462s/low_decibels` | number |
| `racks/m462s/low_step` | number |
| `racks/m462s/on` | bool |
| `racks/m462s/out_db` | number |
| `racks/m462s/out_drive` | number |
| `racks/m462s/pre_drive` | number |
| `racks/m462s/pre_gain_db` | number |
| `racks/m462s/presence_centre` | number |
| `racks/m462s/presence_decibels` | number |
| `racks/m462s/presence_high` | bool |
| `racks/m462s/presence_step` | number |
| `racks/m462t/high_decibels` | number |
| `racks/m462t/high_step` | number |
| `racks/m462t/insert` | bool |
| `racks/m462t/low_decibels` | number |
| `racks/m462t/low_step` | number |
| `racks/m462t/middle_centre` | number |
| `racks/m462t/middle_decibels` | number |
| `racks/m462t/middle_low` | bool |
| `racks/m462t/middle_step` | number |
| `racks/m462t/on` | bool |
| `racks/m462t/out_db` | number |
| `racks/m462t/out_drive` | number |
| `racks/m462t/pre_drive` | number |
| `racks/m462t/pre_gain_db` | number |
| `racks/m464/hf` | number |
| `racks/m464/hf_hz` | number |
| `racks/m464/hf_in` | bool |
| `racks/m464/lf` | number |
| `racks/m464/lf_hz` | number |
| `racks/m464/lf_in` | bool |
| `racks/m464/on` | bool |
| `racks/m464/out_db` | number |
| `racks/m464/out_drive` | number |
| `racks/m464/pre_drive` | number |
| `racks/m464/pre_gain_db` | number |
| `racks/m464v/family` | enum |
| `racks/m464v/hz` | number |
| `racks/m464v/insert` | bool |
| `racks/m464v/on` | bool |
| `racks/m464v/out_db` | number |
| `racks/m464v/out_drive` | number |
| `racks/m464v/pre_drive` | number |
| `racks/m464v/pre_gain_db` | number |
| `racks/m464v/slope` | number |
| `racks/m464v/type` | enum |
| `racks/m464v/width` | number |
| `racks/m466s/adapt` | bool |
| `racks/m466s/hum` | bool |
| `racks/m466s/hum60` | bool |
| `racks/m466s/insert` | bool |
| `racks/m466s/learn` | bool |
| `racks/m466s/nr` | bool |
| `racks/m466s/on` | bool |
| `racks/m466s/out_db` | number |
| `racks/m466s/out_drive` | number |
| `racks/m466s/pre_drive` | number |
| `racks/m466s/pre_gain_db` | number |
| `racks/m466s/reduction_db` | number |
| `racks/m466s/rls_ms` | number |
| `racks/m466s/smooth` | number |
| `racks/m466s/thld_db` | number |

An input reads `null` when nothing is connected, `connected` when the Tap does not measure it, `silent` or `active` when it does. A level is given only while the state is `active`.

A further copy of a rack module is `racks/<module>-<number>/...`, with the same parameters.
