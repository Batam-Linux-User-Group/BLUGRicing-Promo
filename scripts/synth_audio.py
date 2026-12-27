#!/usr/bin/env python3
"""
Synthesize an original 75s 120 BPM minimal electronic launch soundtrack
and subtle tactile UI sound effects for BLUGRicing-Promo.
100% original procedural DSP — zero copyrighted samples.
"""

import math
import struct
import subprocess
import wave
from pathlib import Path

SR = 48000
DURATION = 75.0
N_SAMPLES = int(SR * DURATION)

AUDIO_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/audio")
SFX_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/sfx")


def write_wav(path: Path, samples: list[float]):
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        buf = bytearray()
        for s in samples:
            clamped = max(-0.98, min(0.98, s))
            buf.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(buf))


def synth_soundtrack():
    # 120 BPM -> beat = 0.5s, bar = 2.0s
    # Chord roots (Hz): F#1 (46.25), D1 (36.71), A1 (55.00), E1 (41.20) - 4 bars (8s) each
    chords = [
        (46.25, [185.00, 220.00, 277.18]),  # F#m
        (36.71, [146.83, 220.00, 277.18]),  # Dmaj7
        (55.00, [220.00, 277.18, 329.63]),  # A
        (41.20, [164.81, 246.94, 329.63]),  # E
    ]
    arp_notes = [369.99, 440.00, 554.37, 659.25]  # F#4, A4, C#5, E5

    samples = [0.0] * N_SAMPLES
    lp_pad = 0.0
    lp_arp = 0.0
    seed = 1234567

    for i in range(N_SAMPLES):
        t = i / SR
        bar_idx = int(t // 2.0)
        chord_idx = (bar_idx // 2) % len(chords)
        root_hz, pad_freqs = chords[chord_idx]

        # Section energy curve (0..6s intro, 6..15s canvas, 15..62s main drive, 62..75s outro resolve)
        if t < 6.0:
            energy = 0.28 + 0.32 * (t / 6.0)
        elif t < 15.0:
            energy = 0.65
        elif t < 62.0:
            energy = 0.85 + 0.15 * min(1.0, (t - 15.0) / 35.0)
        else:
            energy = max(0.0, 0.80 * (1.0 - (t - 62.0) / 13.0))

        # 1. Deep atmospheric pad (low-passed detuned sines/triangles)
        pad_raw = 0.0
        for idx, f in enumerate(pad_freqs):
            detune = 1.0 + (idx - 1) * 0.0022
            pad_raw += math.sin(2.0 * math.pi * f * detune * t)
            pad_raw += 0.35 * math.sin(2.0 * math.pi * (f * 0.5) * t)
        pad_raw *= 0.14 * (0.45 + 0.55 * energy)
        lp_pad += 0.018 * (pad_raw - lp_pad)

        # 2. Sub-bass pulse on quarter/8th beats
        beat_t = t % 0.5
        kick = 0.0
        if t >= 6.0 and t < 62.5:
            # Clean punchy electronic kick
            k_freq = 44.0 + 75.0 * math.exp(-36.0 * beat_t)
            kick = 0.34 * energy * math.sin(2.0 * math.pi * k_freq * beat_t) * math.exp(-7.5 * beat_t)

        # Deep continuous sub-bass (root_hz)
        sub_env = 0.55 + 0.45 * math.sin(2.0 * math.pi * 1.0 * t)
        sub = 0.22 * (0.4 + 0.6 * energy) * sub_env * math.sin(2.0 * math.pi * root_hz * t)

        # 3. Progressive minimalist arpeggio (15s -> 62s)
        arp = 0.0
        if 15.0 <= t < 62.0:
            step_t = t % 0.25
            step_idx = int(t // 0.25) % len(arp_notes)
            f_arp = arp_notes[step_idx]
            arp_raw = 0.11 * energy * math.sin(2.0 * math.pi * f_arp * step_t) * math.exp(-11.0 * step_t)
            lp_arp += 0.12 * (arp_raw - lp_arp)
            arp = lp_arp

        # 4. Crisp minimal electronic hi-hat/tick on 16ths (deterministic LCG noise)
        hat = 0.0
        if 6.0 <= t < 62.0:
            tick_t = t % 0.25
            seed = (1103515245 * seed + 12345) & 0x7FFFFFFF
            noise = (seed / 0x3FFFFFFF) - 1.0
            accent = 1.0 if int(t // 0.25) % 2 == 1 else 0.35
            hat = 0.055 * energy * accent * noise * math.exp(-55.0 * tick_t)

        # 5. Opening (0s) & Closing (62s) sub-impact swells
        impact = 0.0
        if t < 1.8:
            impact += 0.32 * math.sin(2.0 * math.pi * (55.0 * math.exp(-1.5 * t) + 32.0) * t) * math.exp(-2.2 * t)
        if 62.0 <= t < 64.5:
            dt = t - 62.0
            impact += 0.36 * math.sin(2.0 * math.pi * (58.0 * math.exp(-1.6 * dt) + 32.0) * dt) * math.exp(-1.9 * dt)

        # Master fade in/out
        master_env = 1.0
        if t < 0.4:
            master_env = t / 0.4
        elif t > 73.0:
            master_env = max(0.0, (75.0 - t) / 2.0)

        mix = (lp_pad + kick + sub + arp + hat + impact) * master_env
        samples[i] = math.tanh(mix * 1.15) * 0.88

    wav_path = AUDIO_DIR / "blug-launch-soundtrack.wav"
    mp3_path = AUDIO_DIR / "blug-launch-soundtrack.mp3"
    write_wav(wav_path, samples)
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(wav_path), "-c:a", "libmp3lame", "-b:a", "256k", str(mp3_path)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    wav_path.unlink()
    print(f"Generated {mp3_path}")


def synth_sfx():
    # 1. Tactile mechanical UI click (0.12s)
    n_click = int(SR * 0.12)
    click = []
    for i in range(n_click):
        t = i / SR
        s = 0.45 * math.sin(2.0 * math.pi * (1400 * math.exp(-45 * t) + 320) * t) * math.exp(-42 * t)
        click.append(s)
    write_wav(SFX_DIR / "ui-click.wav", click)

    # 2. Subtle air transition whoosh (0.45s)
    n_whoosh = int(SR * 0.45)
    whoosh = []
    seed = 987654
    lp = 0.0
    for i in range(n_whoosh):
        t = i / SR
        seed = (1103515245 * seed + 12345) & 0x7FFFFFFF
        noise = (seed / 0x3FFFFFFF) - 1.0
        env = math.sin(math.pi * (t / 0.45)) ** 1.6
        lp += 0.04 * (noise - lp)
        whoosh.append(0.32 * env * lp)
    write_wav(SFX_DIR / "transition-whoosh.wav", whoosh)
    print("Generated SFX wavs")


if __name__ == "__main__":
    synth_soundtrack()
    synth_sfx()
