/**
 * Deterministic 48kHz Stereo WAV Studio Soundscape + SFX Synthesizer
 * Generates keynote BGM + precision-timed SFX bus, then runs FFmpeg
 * sidechain ducking + 2-pass -14 LUFS / -1 dBTP mastering + ffprobe timing sync.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const SR = 48000;
const FPS = 60;
const TRANSITION = 18;
const SCENES = {
  scene1_reveal: 360,
  scene2_context: 420,
  scene3_deepthink: 420,
  scene4_nanobanana: 420,
  scene5_omnilyria: 480,
  scene6_live: 420,
  scene7_ecosystem: 420,
  scene8_finale: 420,
};

const sceneDurations = Object.values(SCENES);
const totalFrames =
  sceneDurations.reduce((a, b) => a + b, 0) -
  (sceneDurations.length - 1) * TRANSITION;
const totalSec = totalFrames / FPS;
const totalSamples = Math.ceil(totalSec * SR);

const outDir = path.resolve("public/audio");
fs.mkdirSync(outDir, { recursive: true });

function writeStereoWav(filePath, left, right) {
  const numSamples = left.length;
  const buffer = Buffer.alloc(44 + numSamples * 4);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 4, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(SR, 24);
  buffer.writeUInt32LE(SR * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 4, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }
  fs.writeFileSync(filePath, buffer);
}

// 1. Synthesize 120 BPM Linear/Apple Keynote Electronic Score (bgm.wav)
const bgmL = new Float32Array(totalSamples);
const bgmR = new Float32Array(totalSamples);

// Chord progression: Cm9 -> AbMaj7 -> EbMaj7 -> Bbadd9 (4s per chord = 8 beats)
const chords = [
  [65.41, 130.81, 155.56, 196.0, 293.66], // Cm9
  [51.91, 103.83, 155.56, 196.0, 261.63], // AbMaj7
  [77.78, 155.56, 196.0, 233.08, 293.66], // EbMaj7
  [58.27, 116.54, 174.61, 233.08, 261.63], // Bbadd9
];

for (let i = 0; i < totalSamples; i++) {
  const t = i / SR;
  const chordIdx = Math.floor(t / 4) % chords.length;
  const chord = chords[chordIdx];
  const beatPhase = (t * 2) % 1; // 120 BPM = 2 beats/sec
  const sidechainPump = 0.65 + 0.35 * Math.pow(beatPhase, 0.45);

  // Fade in 1.2s, fade out 2.5s
  const envIn = Math.min(1, t / 1.2);
  const envOut = Math.min(1, Math.max(0, (totalSec - t) / 2.5));
  const env = envIn * envOut;

  // Warm sub bass
  const sub = Math.sin(2 * Math.PI * chord[0] * t) * 0.24 * sidechainPump;

  // Wide stereo detuned pad
  let padL = 0;
  let padR = 0;
  for (let n = 1; n < chord.length; n++) {
    const freq = chord[n];
    padL += Math.sin(2 * Math.PI * (freq * 0.9985) * t) * 0.055;
    padR += Math.sin(2 * Math.PI * (freq * 1.0015) * t) * 0.055;
  }

  // Subtle 16th-note crystalline arpeggio pulse (after 5.5s)
  let arp = 0;
  if (t > 5.5 && t < totalSec - 3.5) {
    const step = Math.floor(t * 8);
    const stepPhase = (t * 8) % 1;
    const arpFreq = chord[1 + (step % (chord.length - 1))] * 2;
    const pluckEnv = Math.exp(-stepPhase * 14);
    arp = Math.sin(2 * Math.PI * arpFreq * t) * pluckEnv * 0.07;
  }

  // Soft muted kick on beats 1 and 3 after reveal
  let kick = 0;
  if (t > 5.8 && t < totalSec - 4.0) {
    const kPhase = (t * 2) % 1;
    if (kPhase < 0.18) {
      const kFreq = 110 * Math.exp(-kPhase * 28) + 42;
      kick = Math.sin(2 * Math.PI * kFreq * kPhase) * Math.exp(-kPhase * 18) * 0.22;
    }
  }

  bgmL[i] = (sub + padL * sidechainPump + arp * 0.8 + kick) * env;
  bgmR[i] = (sub + padR * sidechainPump + arp * 1.1 + kick) * env;
}

writeStereoWav(path.join(outDir, "bgm.wav"), bgmL, bgmR);

// 2. Synthesize Precision Frame-Synced SFX Track (sfx_bus.wav)
const sfxL = new Float32Array(totalSamples);
const sfxR = new Float32Array(totalSamples);

function addImpact(startFrame, gain = 0.55) {
  const startSample = Math.max(0, Math.round((startFrame / FPS) * SR));
  const dur = Math.round(0.65 * SR);
  for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
    const t = i / SR;
    const freq = 95 * Math.exp(-t * 14) + 34;
    const body = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 6.5);
    const click =
      t < 0.012 ? Math.sin(2 * Math.PI * 1400 * t) * (1 - t / 0.012) * 0.35 : 0;
    const s = (body + click) * gain;
    sfxL[startSample + i] += s;
    sfxR[startSample + i] += s;
  }
}

function addWhoosh(startFrame, gain = 0.32) {
  const startSample = Math.max(0, Math.round((startFrame / FPS) * SR));
  const dur = Math.round(0.38 * SR);
  let seed = 1337 + startFrame;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };
  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
    const norm = i / dur;
    const env = Math.sin(Math.PI * norm) * Math.pow(norm, 0.4);
    const alpha = 0.04 + 0.25 * Math.sin(Math.PI * norm);
    lpL += alpha * (rand() - lpL);
    lpR += alpha * (rand() - lpR);
    sfxL[startSample + i] += lpL * env * gain;
    sfxR[startSample + i] += lpR * env * gain;
  }
}

function addUiTick(startFrame, gain = 0.16, freq = 1760) {
  const startSample = Math.max(0, Math.round((startFrame / FPS) * SR));
  const dur = Math.round(0.06 * SR);
  for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
    const t = i / SR;
    const s = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 90) * gain;
    sfxL[startSample + i] += s;
    sfxR[startSample + i] += s * 0.9;
  }
}

// Compute exact global start frames of all 8 scenes
let cursor = 0;
const sceneStarts = [];
for (let idx = 0; idx < sceneDurations.length; idx++) {
  sceneStarts.push(cursor);
  cursor += sceneDurations[idx] - TRANSITION;
}

// Place SFX 3 frames BEFORE every visual hit and transition
addImpact(3, 0.65); // Cold open star hit
addUiTick(36, 0.18, 1960);

for (let i = 1; i < sceneStarts.length; i++) {
  const cutFrame = sceneStarts[i];
  addWhoosh(cutFrame - 6, 0.38);
  addImpact(cutFrame + 2, 0.52);
  // Staggered UI ticks for scene cards
  addUiTick(cutFrame + 24, 0.14, 1568);
  addUiTick(cutFrame + 32, 0.14, 1760);
  addUiTick(cutFrame + 40, 0.14, 2093);
}

writeStereoWav(path.join(outDir, "sfx_bus.wav"), sfxL, sfxR);

// 3. Mix with FFmpeg sidechain ducking + 2-pass -14 LUFS / -1 dBTP mastering
const bgmPath = path.join(outDir, "bgm.wav");
const sfxPath = path.join(outDir, "sfx_bus.wav");
const rawMix = path.join(outDir, "mix_raw.wav");
const masterOut = path.join(outDir, "master_14lufs.m4a");

execSync(
  `ffmpeg -y -i "${sfxPath}" -i "${bgmPath}" -filter_complex "[1:a]volume=0.82[bgm];[bgm][0:a]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=280[ducked];[0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2:normalize=0[out]" -map "[out]" "${rawMix}"`,
  { stdio: "inherit" }
);

// Pass 1: Measure loudness
const pass1 = execSync(
  `ffmpeg -y -i "${rawMix}" -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1`,
  { encoding: "utf8" }
);
const jsonMatch = pass1.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
if (jsonMatch) {
  const stats = JSON.parse(jsonMatch[0]);
  execSync(
    `ffmpeg -y -i "${rawMix}" -af loudnorm=I=-14:TP=-1:LRA=11:measured_I=${stats.input_i}:measured_TP=${stats.input_tp}:measured_LRA=${stats.input_lra}:measured_thresh=${stats.input_thresh}:offset=${stats.target_offset}:linear=true -c:a aac -b:a 256k -ar 48000 "${masterOut}"`,
    { stdio: "inherit" }
  );
} else {
  execSync(
    `ffmpeg -y -i "${rawMix}" -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 256k -ar 48000 "${masterOut}"`,
    { stdio: "inherit" }
  );
}

// 4. Measure real mastered audio duration via ffprobe & update src/timing.json
const measuredSec = parseFloat(
  execSync(
    `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${masterOut}"`,
    { encoding: "utf8" }
  ).trim()
);

const timingPayload = {
  fps: FPS,
  transitionFrames: TRANSITION,
  scenes: SCENES,
  totalFrames,
  audioMeasuredSec: Number(measuredSec.toFixed(3)),
};
fs.writeFileSync(
  path.resolve("src/timing.json"),
  JSON.stringify(timingPayload, null, 2) + "\n"
);

console.log("Audio mastered (-14 LUFS / -1 dBTP) & synced:", timingPayload);
