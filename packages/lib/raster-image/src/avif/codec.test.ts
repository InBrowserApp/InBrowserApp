// @vitest-environment node
import { readFile } from "node:fs/promises"
import { WASI } from "node:wasi"
import { expect, test } from "vitest"
import type { Codec } from "./codec"

test.each([-1, 0, 2])(
  "decodes an AVIF sequence with repetition count %d",
  async (repetitions) => {
    const bytes = await readFile(new URL("./codec.wasm", import.meta.url))
    const wasi = new WASI({ version: "preview1" })
    const { instance } = await WebAssembly.instantiate(
      new Uint8Array(bytes),
      wasi.getImportObject() as WebAssembly.Imports
    )
    wasi.initialize(instance)
    const codec = instance.exports as Codec
    const width = 16
    const height = 16
    const size = width * height * 4
    const pixels = codec.malloc(size)
    const writer = codec.writer_create(width, height, repetitions)
    expect(writer).not.toBe(0)

    for (const [delay, color] of [
      [167, [255, 0, 0, 128]],
      [333, [0, 215, 0, 255]],
    ] as const) {
      const frame = new Uint8Array(codec.memory.buffer, pixels, size)
      for (let offset = 0; offset < frame.length; offset += 4)
        frame.set(color, offset)
      expect(codec.writer_add(writer, pixels, delay)).toBe(1)
    }
    const output = codec.writer_finish(writer)
    expect(output).not.toBe(0)
    const length = codec.writer_size(writer)
    const reader = codec.reader_create(output, length)
    expect(reader).not.toBe(0)

    const info = new Int32Array(
      codec.memory.buffer,
      codec.reader_info(reader),
      9
    )
    expect(Array.from(info)).toEqual([16, 16, 0, 0, 16, 16, 2, repetitions, 1])
    for (const [delay, alpha] of [
      [167, 128],
      [333, 255],
    ] as const) {
      expect(codec.reader_next(reader, pixels)).toBeCloseTo(delay)
      expect(new Uint8Array(codec.memory.buffer, pixels, 4)[3]).toBe(alpha)
    }

    codec.reader_destroy(reader)
    codec.writer_destroy(writer)
    codec.free(pixels)
  }
)
