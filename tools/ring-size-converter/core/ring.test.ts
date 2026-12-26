import { it, expect } from "vitest"
import { sizes, convert, chart, type Unit } from "./ring"
function get(unit: Unit, value: string, lang = "en") {
  const result = convert(unit, value, lang)
  if (typeof result === "string") throw Error(result)
  return result
}
it("uses inside measurements and independently rounds regional sizes", () => {
  const ring = get("us", "7")
  expect(ring.diameter).toBeCloseTo(17.3196, 6)
  expect(ring.circumference).toBeCloseTo(54.411128, 6)
  expect(ring).toMatchObject({ us: 7, uk: "N½", eu: 54 })
  expect(get("uk", "C").circumference).toBe(40)
  expect(get("eu", "54").uk).toBe("N")
  expect(get("diameter", "17,32", "de").us).toBe(7)
  expect(get("circumference", "٥٤٫٤١", "ar").uk).toBe("N½")
})
it("preserves every nominal size through both displayed measurements", () => {
  for (const key of ["us", "uk", "eu"] as const)
    for (const value of sizes[key]) {
      const ring = get(key, String(value))
      expect(ring[key]).toBe(value)
      for (const field of ["diameter", "circumference"] as const) {
        const text = ring[field].toLocaleString("en", {
          maximumFractionDigits: 2,
        })
        expect(get(field, text)[key]).toBe(value)
      }
    }
})
it("rounds exact ties upward and leaves unavailable sizes blank", () => {
  for (let i = 0; i < 64; i++) {
    const mid = (116300 + 2032 * i + 1016) / 10000
    expect(get("diameter", String(mid)).us).toBe((i + 1) / 4)
    expect(get("diameter", String(mid - 0.00001)).us).toBe(i / 4)
  }
  expect(get("circumference", "40.3125").uk).toBe("C½")
  expect(get("circumference", "54.5").eu).toBe(55)
  expect(chart[0]?.uk).toBeUndefined()
  expect(get("eu", "78").us).toBeUndefined()
})
it("distinguishes blank entries from invalid measurements", () => {
  expect(convert("diameter", " ", "en")).toBe("empty")
  for (const text of ["0", "10", "25", "-1", "not a number", "1,500"])
    expect(convert("diameter", text, "en")).toBe("invalid")
})
