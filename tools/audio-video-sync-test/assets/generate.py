"""Rebuild the reference clip and poster with Python, Pillow and FFmpeg."""

import math
from pathlib import Path
import struct
import subprocess
from tempfile import TemporaryDirectory
import wave

from PIL import Image, ImageDraw

ASSETS = Path(__file__).resolve().parent
WIDTH, HEIGHT = 1280, 720
FPS, SECONDS, SAMPLE_RATE = 60, 12, 48_000
CENTER_X, CENTER_Y = WIDTH // 2, HEIGHT // 2 - 30


def make_frame(index):
    elapsed = index / FPS
    lit = index >= FPS and index % FPS < 5
    frame = Image.new("RGB", (WIDTH, HEIGHT), "#101726")
    draw = ImageDraw.Draw(frame)
    # Keep the bright cue in a small central area. The rail positions are visible
    # throughout playback and the bead crosses the target once a second.
    draw.rounded_rectangle((125, 212, 1155, 448), 48, fill="#172337")
    draw.line((192, CENTER_Y, 1088, CENTER_Y), fill="#52637a", width=6)
    for x in range(192, 1089, 112):
        draw.line((x, 384, x, 398), fill="#637895", width=4)
    marker = "#63eed3" if lit else "#637895"
    draw.line((CENTER_X, 244, CENTER_X, 416), fill=marker, width=4)
    draw.ellipse((590, 280, 690, 380), fill=marker if lit else "#101726",
                 outline=marker, width=5)
    x = CENTER_X + round(448 * math.sin(math.pi * elapsed))
    bead = "#142838" if lit else "#eef4ff"
    draw.ellipse((x - 13, CENTER_Y - 13, x + 13, CENTER_Y + 13), fill=bead)
    return frame


def write_audio(path):
    silent_second = bytes(SAMPLE_RATE * 2)
    cue_second = bytearray(silent_second)
    for sample in range(SAMPLE_RATE * 65 // 1000):
        time = sample / SAMPLE_RATE
        envelope = min(1, time / 0.001, (0.065 - time) / 0.012)
        value = round(9500 * envelope * math.sin(math.tau * 660 * time))
        struct.pack_into("<h", cue_second, 2 * sample, value)
    with wave.open(str(path), "wb") as audio:
        audio.setparams((1, 2, SAMPLE_RATE, 0, "NONE", "not compressed"))
        audio.writeframes(silent_second + cue_second * (SECONDS - 1))


def main():
    make_frame(FPS // 2).save(ASSETS / "poster.png", optimize=True)
    with TemporaryDirectory() as scratch:
        audio = Path(scratch) / "cue.wav"
        write_audio(audio)
        command = [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-f", "rawvideo", "-pixel_format", "rgb24",
            "-video_size", f"{WIDTH}x{HEIGHT}", "-framerate", str(FPS), "-i", "-",
            "-i", str(audio),
            "-c:v", "libx264", "-profile:v", "high", "-level:v", "3.2",
            "-pix_fmt", "yuv420p", "-crf", "19", "-tune", "animation",
            "-g", str(FPS), "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart",
            str(ASSETS / "audio-video-sync-test.mp4"),
        ]
        with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
            for index in range(FPS * SECONDS):
                encoder.stdin.write(make_frame(index).tobytes())
            encoder.stdin.close()
            if encoder.wait():
                raise SystemExit("FFmpeg could not encode the reference clip")


if __name__ == "__main__":
    main()
