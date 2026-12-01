import Decimal from "decimal.js"
import { expect, test } from "vitest"

import { calculateScreen, convertLength } from "./screen"

test("computes exact geometric ratios for a 3-4-5 display", () => {
  const display = calculateScreen(300, 400, new Decimal("12.7"), "centimeter")
  expect(display.ppi.toString()).toBe("100")
  expect(display.width.toString()).toBe("3")
  expect(display.height.toString()).toBe("4")
  expect(display.aspectRatio).toEqual([3, 4])
  expect(display.pixelPitch.toString()).toBe("0.254")
  expect(convertLength(display.width, "inch", "centimeter").toString()).toBe(
    "7.62"
  )
})

test("matches the 27-inch QHD worked example", () => {
  const display = calculateScreen(2560, 1440, new Decimal(27), "inch")
  expect(display.ppi.toFixed(2)).toBe("108.79")
  expect(display.width.toFixed(2)).toBe("23.53")
  expect(display.height.toFixed(2)).toBe("13.24")
  expect(display.aspectRatio).toEqual([16, 9])
  expect(display.pixelPitch.toFixed(4)).toBe("0.2335")
})

test("reduces an ultrawide resolution without rounding to its marketing class", () => {
  const display = calculateScreen(3440, 1440, new Decimal(34), "inch")
  expect(display.aspectRatio).toEqual([43, 18])
  expect(display.width.div(display.height).toNumber()).toBeCloseTo(43 / 18, 12)
})

test("unit switching preserves the represented length", () => {
  const inches = new Decimal("20.1234567890123456")
  const centimeters = convertLength(inches, "inch", "centimeter")
  expect(convertLength(centimeters, "centimeter", "inch").eq(inches)).toBe(true)
  expect(convertLength(centimeters, "centimeter", "centimeter")).toBe(
    centimeters
  )
})
