import Decimal from "decimal.js"
import { expect, test } from "vitest"

import { formatDiagonal, formatMetric } from "./format"

test("localizes ordinary dimensions and rounds pixel pitch", () => {
  expect(formatDiagonal(new Decimal("68.58"), "fr")).toBe("68,58")
  expect(formatMetric(new Decimal("0.233486"), "en", 4, "millimeter")).toBe(
    "0.2335 mm"
  )
  expect(formatMetric(new Decimal("108.7855"), "de", 2)).toBe("108,79")
})

test("keeps very small and large measurements legible", () => {
  expect(formatMetric(new Decimal("0.000001"), "en", 4)).toBe("1E-6")
  expect(formatMetric(new Decimal("1.234567e12"), "en", 2)).toBe("1.2346E12")
  expect(formatMetric(new Decimal("3.14e333"), "en", 2, "inch")).toBe(
    "3.1400e+333 in"
  )
  expect(formatMetric(new Decimal("3.14e333"), "en", 2)).toBe("3.1400e+333")
  expect(formatDiagonal(new Decimal("2.54e-11"), "fr")).toBe("2.54e-11")
  expect(formatDiagonal(new Decimal("2.54e16"), "en")).toBe("2.54e+16")
})
