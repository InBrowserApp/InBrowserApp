import { expect, it } from "vitest"
import { adjust } from "./volume"
it("caps both stereo channels at the same gain using the largest absolute sample", async () => {
  const channels = [
    new Float32Array([0.25, -0.125]),
    new Float32Array([-0.5, 0.125]),
  ]
  const result = adjust({ channels, gain: 12 })
  if (result === "silent") throw new Error()
  expect(result.applied).toBeCloseTo(6.0206, 4)
  const output = new DataView(await result.output.arrayBuffer())
  expect(output.getUint32(24, true)).toBe(48000)
  expect([44, 46, 48, 50].map((i) => output.getInt16(i, true))).toEqual([
    16384, -32768, -8192, 8192,
  ])
  expect(channels[0]![0]).toBe(0.25)
})
it("attenuates, reports silence and rejects invalid samples", async () => {
  const run = (n: number) =>
    adjust({ channels: [new Float32Array([n])], gain: -6 })
  const result = run(1)
  if (result === "silent") throw new Error()
  expect(result.applied).toBe(-6)
  expect(
    new DataView(await result.output.arrayBuffer()).getInt16(44, true)
  ).toBe(16423)
  expect(run(0)).toBe("silent")
  expect(() => run(NaN)).toThrow("Invalid samples")
})
