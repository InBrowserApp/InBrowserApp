// Run from the repository with Node and FFmpeg installed.
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

const audioPackage = new URL(
  "../../../packages/lib/midi-audio/",
  import.meta.url
)
const requireFromAudio = createRequire(new URL("package.json", audioPackage))
const { SoundBankLoader, SpessaSynthProcessor } = await import(
  requireFromAudio.resolve("spessasynth_core")
)
const soundFont = readFileSync(
  new URL("assets/GeneralUserGS.sf3", audioPackage)
)

const rate = 32_000
const length = rate * 3
const roots = Array.from({ length: 14 }, (_, index) => 24 + index * 6)

for (const [name, program] of [
  ["grand", 0],
  ["electric", 4],
]) {
  const synth = new SpessaSynthProcessor(rate, { eventsEnabled: false })
  synth.soundBankManager.addSoundBank(
    SoundBankLoader.fromArrayBuffer(
      soundFont.buffer.slice(
        soundFont.byteOffset,
        soundFont.byteOffset + soundFont.byteLength
      )
    ),
    "GeneralUser GS"
  )
  await synth.ready
  synth.programChange(0, program)
  synth.controllerChange(0, 91, 0)
  synth.controllerChange(0, 93, 0)

  const pcm = new Float32Array(roots.length * length)
  const left = new Float32Array(length)
  const right = new Float32Array(length)
  let peak = 0
  for (const [sampleIndex, note] of roots.entries()) {
    synth.stopAll(true)
    synth.noteOn(0, note, 88)
    left.fill(0)
    right.fill(0)
    // The processor expects short render blocks.
    for (let frame = 0; frame < length; frame += 128) {
      synth.process(left, right, frame, Math.min(128, length - frame))
    }
    for (let frame = 0; frame < length; frame++) {
      const tail = Math.min(1, (length - frame) / (rate * 0.04))
      const value = (left[frame] + right[frame]) * 0.5 * tail
      pcm[sampleIndex * length + frame] = value
      peak = Math.max(peak, Math.abs(value))
    }
  }
  const wav = Buffer.alloc(pcm.length * 2)
  for (let frame = 0; frame < pcm.length; frame++) {
    wav.writeInt16LE(Math.round((pcm[frame] * 24_000) / peak), frame * 2)
  }
  const result = spawnSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-f",
      "s16le",
      "-ar",
      String(rate),
      "-ac",
      "1",
      "-i",
      "pipe:0",
      "-c:a",
      "libmp3lame",
      "-b:a",
      "64k",
      fileURLToPath(new URL(`${name}.mp3`, import.meta.url)),
    ],
    { input: wav, stdio: ["pipe", "inherit", "inherit"] }
  )
  if (result.error) throw result.error
  if (result.status) process.exit(result.status)
}
