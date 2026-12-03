// @vitest-environment node

import { readAnimation } from "@workspace/raster-image/animation-frames"
import {
  pngChunk,
  pngSignature,
  readChunkType,
} from "@workspace/raster-image/png-chunks"
import { unzlibSync, zlibSync } from "fflate"
import { expect, it } from "vitest"
import { compressApng } from "./compression"

const header = Uint8Array.of(0, 0, 0, 32, 0, 0, 0, 4, 8, 6, 0, 0, 0)
const raw = new Uint8Array(4 * (32 * 4 + 1))
raw.set([50, 60, 70, 128], 1)

function control(sequence: number, duration: number) {
  const data = new Uint8Array(26)
  const view = new DataView(data.buffer)
  view.setUint32(0, sequence)
  view.setUint32(4, 32)
  view.setUint32(8, 4)
  view.setUint16(20, duration)
  view.setUint16(22, 1000)
  return pngChunk("fcTL", data)
}

function frameData(sequence: number, compressed: Uint8Array) {
  const data = new Uint8Array(4 + compressed.length)
  new DataView(data.buffer).setUint32(0, sequence)
  data.set(compressed, 4)
  return pngChunk("fdAT", data)
}

function fixture({
  poster,
  split,
  weak,
}: {
  poster: boolean
  split: boolean
  weak: boolean
}) {
  const level = weak ? 0 : 9
  const data = zlibSync(raw, { level })
  const other = raw.slice()
  other[1] = 71
  const second = zlibSync(other, { level })
  const metadata = pngChunk("tEXt", new TextEncoder().encode("Creator\0test"))
  const sequence = poster ? 2 : 1

  return new Blob([
    pngSignature,
    pngChunk("IHDR", header),
    pngChunk("acTL", Uint8Array.of(0, 0, 0, 2, 0, 0, 0, 3)),
    ...(poster ? [] : [control(0, 300)]),
    ...(split
      ? [
          pngChunk("IDAT", data.subarray(0, 6)),
          pngChunk("IDAT", data.subarray(6)),
        ]
      : [pngChunk("IDAT", data)]),
    ...(poster ? [control(0, 300), frameData(1, data)] : []),
    control(sequence, 700),
    ...(split
      ? [
          frameData(sequence + 1, second.subarray(0, 6)),
          metadata,
          frameData(sequence + 2, second.subarray(6)),
        ]
      : [frameData(sequence + 1, second), metadata]),
    pngChunk("IEND", new Uint8Array()),
  ]).arrayBuffer()
}

async function imageBytes(png: Blob) {
  const view = new DataView(await png.arrayBuffer())
  const bytes: number[] = []
  for (let offset = 8; offset + 12 <= view.byteLength;) {
    const length = view.getUint32(offset)
    if (readChunkType(view, offset + 4) === "IDAT") {
      bytes.push(...new Uint8Array(view.buffer, offset + 8, length))
    }
    offset += length + 12
  }
  return unzlibSync(Uint8Array.from(bytes))
}

it.each([false, true])(
  "keeps pixels and timing with separate poster = %s",
  async (poster) => {
    const input = await fixture({ poster, split: true, weak: true })
    const compressed = await compressApng(input)
    expect(compressed).not.toBeNull()
    expect(compressed!.size).toBeLessThan(input.byteLength)
    const before = await readAnimation(input, "apng")
    const after = await readAnimation(await compressed!.arrayBuffer(), "apng")
    expect(after).toMatchObject({ width: 32, height: 4, plays: 3, count: 2 })
    const beforeFrames = [...before.frames]
    const afterFrames = [...after.frames]
    expect(afterFrames.map((frame) => frame.delay)).toEqual([300, 700])
    expect(await compressed!.text()).toContain("Creator\0test")
    for (const [index, frame] of afterFrames.entries()) {
      const a = await imageBytes(frame.image() as Blob)
      const b = await imageBytes(beforeFrames[index]!.image() as Blob)
      expect(a).toEqual(b)
    }
    expect(await imageBytes(compressed!)).toEqual(raw)
  }
)

it("keeps the original if no rewrite saves bytes", async () => {
  const input = await fixture({ poster: false, split: false, weak: false })
  expect(await compressApng(input)).toBeNull()
})

async function addChunk(buffer: ArrayBuffer, type: string) {
  const bytes = new Uint8Array(buffer)
  return new Blob([
    bytes.subarray(0, -12),
    pngChunk(type, Uint8Array.of(1, 2)),
    bytes.subarray(-12),
  ]).arrayBuffer()
}

it("keeps unknown unsafe ancillary chunks by leaving the source intact", async () => {
  const input = await fixture({ poster: false, split: false, weak: true })
  expect(await compressApng(await addChunk(input, "vpAU"))).toBeNull()
  const safe = await compressApng(await addChunk(input, "vpAu"))
  expect(await safe!.text()).toContain("vpAu")
})

it("keeps padded IDAT data while compressing other frame streams", async () => {
  const input = await fixture({ poster: false, split: false, weak: true })
  const bytes = new Uint8Array(input)
  // The first IDAT follows the signature, IHDR, acTL and the first fcTL.
  const offset = 8 + 25 + 20 + 38
  const length = new DataView(input).getUint32(offset)
  const padded = new Uint8Array(length + 4)
  padded.set(bytes.subarray(offset + 8, offset + 8 + length))
  const original = await new Blob([
    bytes.subarray(0, offset),
    pngChunk("IDAT", padded),
    bytes.subarray(offset + 12 + length),
  ]).arrayBuffer()
  const compressed = await compressApng(original)
  expect(compressed!.size).toBeLessThan(original.byteLength)
  expect(await imageBytes(compressed!)).toEqual(raw)
  expect(
    await readAnimation(await compressed!.arrayBuffer(), "apng")
  ).toMatchObject({ count: 2 })
})
