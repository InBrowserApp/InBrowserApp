import { expect, it } from "vitest"
import { calculate, example } from "./wall"

function wall(lang: string, conductivity: string) {
  return calculate([{ id: 0, thickness: "100", conductivity }], lang)
}

it("accepts unambiguous decimals from product sheets", () => {
  for (const value of [
    "0,040",
    "0.040",
    ".04",
    ",04",
    "０．０４０",
    "０，０４０",
  ]) {
    expect(wall("de", value).result?.total).toBe("2,67")
    expect(wall("en", value).result?.total).toBe("2.67")
  }
  expect(wall("de", "1.0").result?.total).toBe("0,27")
  expect(wall("en", "1,00").result?.total).toBe("0.27")
  expect(wall("en", "１，２３４").result).toBeUndefined()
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

it("adds both surface films once and inverts the unrounded resistance", () => {
  const layers = example("en")
  const output = calculate(layers, "en")
  expect(output.rows.map((r) => r.r)).toEqual(["2.5", "0.2"])
  expect(output.result).toEqual({ total: "2.87", u: "0.348432" })
  expect(calculate(layers.slice().reverse(), "en")).toEqual({
    ...output,
    rows: output.rows.slice().reverse(),
  })
  expect(calculate(example("de"), "de").result?.u).toBe("0,348432")
  layers[0]!.conductivity = "0"
  expect(calculate(layers, "en").rows[0]?.conductivity).toBe("positive")
})

it("keeps U unchanged when insulation is split into two layers", () => {
  const insulation = { id: 0, thickness: "101", conductivity: "0,035" }
  const masonry = example("de")[1]!
  const whole = calculate([insulation, masonry], "de")
  // Inverting the displayed total instead would give 0,307153.
  expect(whole.result).toEqual({ total: "3,25571", u: "0,307152" })
  const half = { ...insulation, thickness: "50,5" }
  const split = calculate([half, { ...half, id: 2 }, masonry], "de")
  expect(split.result).toEqual(whole.result)
})

it("rounds an exact midpoint consistently when a layer is split into thirds", () => {
  const layer = (thickness: string, id: number) => ({
    id,
    thickness,
    conductivity: "0.768",
  })
  const whole = calculate([layer("30", 0)], "en")
  const split = calculate(["10", "10", "10"].map(layer), "en")
  // 0.17 + 30 / 768 = 0.2090625
  expect(whole.result?.total).toBe("0.209063")
  expect(split.result).toEqual(whole.result)
})
