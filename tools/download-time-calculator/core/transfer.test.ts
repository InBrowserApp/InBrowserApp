import { expect, test } from "vitest"
import {
  durationText,
  formatRate,
  readAmount,
  sizeBits,
  speeds,
  transferSeconds,
} from "./transfer"

test.each([
  ["10", "GB", "100", "Mbps", 800],
  ["10", "GB", "20", "Mbps", 4000],
  ["10", "GB", "12.5", "MB/s", 800],
  ["10", "GiB", "100", "Mbps", 859],
  ["1", "TB", "1", "Gbps", 8000],
  ["1", "TiB", "1", "MiB/s", 1048576],
  ["125", "kB", "1000", "kbps", 1],
  ["1", "MB", "1", "GiB/s", 0],
  ["125.000000000000000000001", "MB", "1", "Gbps", 2],
  ["125", "MB", "0.9999999999999999999999", "Gbps", 2],
  ["1e30", "TB", "1", "kbps", null],
] as const)(
  "estimates %s %s at %s %s",
  (size, sizeUnit, speed, speedUnit, expected) => {
    const bits = readAmount(size, sizeBits[sizeUnit], "en")!
    const rate = readAmount(speed, speeds[speedUnit], "en")!
    expect(transferSeconds(bits, rate)).toBe(expected)
  }
)

test("accepts decimal commas, Arabic digits and full-width input", () => {
  expect(readAmount("1.024,5", 1, "de")?.toString()).toBe("1024.5")
  expect(readAmount("١٢٫٥", 8, "ar")?.toString()).toBe("100")
  expect(readAmount("１２．５", 8, "ja")?.toString()).toBe("100")
  for (const bad of ["", "0", "-1", "12,34", "1e999", "100 MB"]) {
    expect(readAmount(bad, 1, "en")).toBeNull()
  }
})

test("formats duration units and skips zero components", () => {
  expect(durationText(90061, "en")).toBe(
    "1\u00a0day 1\u00a0hr 1\u00a0min 1\u00a0sec"
  )
  expect(durationText(86401, "en")).toBe("1\u00a0day 1\u00a0sec")
  expect(durationText(4000, "zh-CN")).toBe("1小时 6分钟 40秒")
})

test("converts binary rates to decimal speeds and preserves tiny rates", () => {
  const rate = readAmount("1", speeds["MiB/s"], "en")!
  expect(formatRate(rate, "Mbps", "en")).toBe("8.388608\u00a0Mbps")
  expect(formatRate(rate, "MB/s", "fr")).toBe("1,048576\u00a0MB/s")
  const tiny = readAmount("1e-30", speeds.Mbps, "en")!
  expect(formatRate(tiny, "MB/s", "en")).toBe("1.25e-31\u00a0MB/s")
})
