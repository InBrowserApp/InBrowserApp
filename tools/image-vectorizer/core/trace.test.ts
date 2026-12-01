import { readFileSync } from "node:fs"
import init, { to_svg } from "vtracer-wasm"
import { beforeAll, expect, it } from "vitest"
import {
  finishTrace,
  preparePixels,
  sampleSize,
  traceConfig,
  type TraceOptions,
} from "./trace"

beforeAll(async () => {
  await init({
    module_or_path: readFileSync(
      new URL(import.meta.resolve("vtracer-wasm/vtracer.wasm"))
    ),
  })
})

function trace(data: Uint8ClampedArray<ArrayBuffer>, options: TraceOptions) {
  const sample = preparePixels({ data, width: 64, height: 64 }, options)
  if (!sample) return null
  const svg = to_svg(
    sample.rgba,
    sample.width,
    sample.height,
    traceConfig(options)
  )
  return finishTrace(svg, sample, { width: 128, height: 128 })
}

it("traces colored shapes into scalable paths at the original dimensions", () => {
  const pixels = new Uint8ClampedArray(64 * 64 * 4)
  for (let y = 4; y < 60; y++) {
    for (let x = 5; x < 59; x++) {
      pixels.set(
        x < 31 ? [210, 50, 60, 255] : [50, 120, 210, 255],
        (y * 64 + x) * 4
      )
    }
  }
  const svg = trace(pixels, { mode: "color", detail: 3 })
  expect(svg).toContain('width="128" height="128" viewBox="0 1 64 64"')
  expect(svg).toContain('preserveAspectRatio="none"')
  expect(svg?.match(/<path /g)).toHaveLength(2)
  expect(svg).not.toContain("<image")
})

it("retains one colored detail completely surrounded by a different fill", () => {
  const pixels = new Uint8ClampedArray(64 * 64 * 4)
  for (let y = 8; y < 56; y++) {
    for (let x = 8; x < 56; x++) {
      const sun = x >= 24 && x < 44 && y >= 24 && y < 44
      pixels.set(
        sun ? [232, 161, 84, 255] : [23, 63, 67, 255],
        (y * 64 + x) * 4
      )
    }
  }
  const svg = trace(pixels, { mode: "color", detail: 3 })
  expect(svg?.match(/<path /g)).toHaveLength(2)
})

it("maps a fully opaque scanline across the original width", () => {
  const original = { width: 10000, height: 1 }
  const { width, height } = sampleSize(original)
  const data = new Uint8ClampedArray(width * height * 4).fill(255)
  const options = { mode: "color", detail: 3 } as const
  const sample = preparePixels({ data, width, height }, options)!
  expect(sample).toMatchObject({ width: 3072, height: 1, top: 0 })
  const svg = finishTrace(
    to_svg(sample.rgba, width, height, traceConfig(options)),
    sample,
    original
  )
  expect(svg).toContain(
    'width="10000" height="1" viewBox="0 0 3072 1" preserveAspectRatio="none"'
  )
})

it("reports no trace for a clear image or a color speck with no visible path", () => {
  const pixels = new Uint8ClampedArray(64 * 64 * 4)
  const options = { mode: "color", detail: 3 } as const
  expect(trace(pixels, options)).toBeNull()
  pixels.set([232, 161, 84, 255], (24 * 64 + 24) * 4)
  expect(trace(pixels, options)).toBeNull()
})

it("uses luminance and leaves transparent areas out of monochrome tracing", () => {
  const pixels = new Uint8ClampedArray(64 * 64 * 4)
  for (let y = 16; y < 48; y++) {
    for (let x = 8; x < 56; x++) {
      pixels.set([245, 40, 80, 255], (y * 64 + x) * 4)
    }
  }
  expect(
    trace(pixels.slice(), { mode: "monochrome", threshold: 50 })
  ).toBeNull()
  const svg = trace(pixels.slice(), { mode: "monochrome", threshold: 100 })
  expect(svg?.match(/<path /g)).toHaveLength(1)
  expect(svg).toMatch(/fill="#000000"/i)
  expect(trace(pixels, { mode: "monochrome", threshold: 0 })).toBeNull()
  expect(
    trace(new Uint8ClampedArray(pixels.length).fill(255), {
      mode: "monochrome",
      threshold: 255,
    })
  ).toBeNull()
})

it("samples very large source images proportionally", () => {
  expect(sampleSize({ width: 480, height: 640 })).toEqual({
    width: 480,
    height: 640,
  })
  expect(sampleSize({ width: 8000, height: 4000 })).toEqual({
    width: 2449,
    height: 1225,
  })
  expect(sampleSize({ width: 4096, height: 1 })).toEqual({
    width: 3072,
    height: 1,
  })
})
