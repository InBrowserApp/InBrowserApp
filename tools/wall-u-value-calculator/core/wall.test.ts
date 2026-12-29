import { expect, it } from "vitest"
import { calculate } from "./wall"

function wall(lang: string, conductivity: string) {
  return calculate([{ id: 0, thickness: "100", conductivity }], lang)
}

it("accepts unambiguous decimals from product sheets", () => {
  for (const value of ["0,040", "0.040", ".04", ",04"]) {
    expect(wall("de", value).result?.total).toBe("2,67")
    expect(wall("en", value).result?.total).toBe("2.67")
  }
  expect(wall("de", "1.234").result).toBeUndefined()
  expect(wall("en", "1,234").result).toBeUndefined()
})

it("reads native digits and full-width decimal points", () => {
  for (const [lang, k] of [
    ["ar", "٠٫٠٤"],
    ["hi", "०.०४"],
    ["th", "๐.๐๔"],
    ["ja", "０．０４"],
  ] as const) {
    expect(wall(lang, k).result).toEqual(wall(lang, "0.04").result)
    expect(wall(lang, k).rows[0]?.conductivity).toBeUndefined()
  }
})

it("rounds the exact midpoint U = 75/128 consistently for split masonry", () => {
  const insulation = { id: 0, thickness: "50", conductivity: "0.04" }
  for (const parts of [["215"], ["100", "115"]]) {
    const masonry = parts.map((thickness, i) => ({
      id: i + 1,
      thickness,
      conductivity: "0.75",
    }))
    expect(calculate([insulation, ...masonry], "en").result?.u).toBe("0.585938")
  }
})
