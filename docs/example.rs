// Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
// Cargo: wbs-m462 = { git = "https://github.com/WardBeckSystems/MODULES.FILTERS.M462-Equalizer-Module", default-features = false }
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
