import { expect, test } from "vitest"
import { angleAt, position, standard, values } from "./ucir"
test("reduces radians and reflects exact values across quadrants", () => {
  expect(values(135, String)).toEqual({
    degrees: "135°",
    radians: "3π/4",
    cos: "−√2/2",
    sin: "√2/2",
    tan: "−1",
  })
  expect(values(210, String).tan).toBe("√3/3")
  expect(values(300, String).sin).toBe("−√3/2")
  expect(values(180, String).radians).toBe("π")
  expect(values(360, String).radians).toBe("2π")
  expect(values(0, String).radians).toBe("0")
  expect(values(270, String).tan).toBeNull()
  expect(values(89, String).tan).toBe(String(Math.tan((89 * Math.PI) / 180)))
})
test("maps every degree to a point and lets users select outer labels", () => {
  for (let a = 0; a < 360; a++) {
    const { x, y } = position(a)
    expect(angleAt(x * 145, y * 145)).toBe(a)
    expect(x * x + y * y).toBeCloseTo(1, 14)
  }
  for (const a of standard.slice(0, -1)) {
    const { x, y } = position(a)
    expect(angleAt(x * 175 + 2, y * 175)).toBe(a)
  }
  expect(angleAt(0, 0)).toBeNull()
})
