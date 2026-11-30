import { expect, it } from "vitest"

import { encodeMono } from "./mono"

const left = Float32Array.of(0.5, -0.5, 0.25)
const right = Float32Array.of(0.5, 0.5, -0.75)

it.each([
  ["mix", [16384, 0, -8192]],
  ["left", [16384, -16384, 8192]],
  ["right", [16384, 16384, -24576]],
] as const)("writes a single 16-bit WAV channel in %s mode", (mode, values) => {
  const result = encodeMono(left, right, 44_100, mode)
  const wav = new DataView(result)
  expect(wav.getUint16(22, true)).toBe(1)
  expect(wav.getUint32(24, true)).toBe(44_100)
  expect(wav.getUint16(34, true)).toBe(16)
  expect(wav.getUint32(40, true)).toBe(values.length * 2)
  expect(values.map((_, i) => wav.getInt16(44 + i * 2, true))).toEqual(values)
})
