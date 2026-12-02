import { expect, test } from "vitest"

import names from "../data/names.json"
import messages from "../messages/en.json"
import {
  elements,
  formatConfiguration,
  formatMass,
  nextElement,
  searchElements,
} from "./elements"

const at = (number: number) => elements[number - 1]!

test("contains every element and a unique cell without holes in the atomic-number sequence", () => {
  expect(elements.map(({ number }) => number)).toEqual(
    Array.from({ length: 118 }, (_, index) => index + 1)
  )
  expect(
    new Set(elements.map(({ row, column }) => `${row}-${column}`)).size
  ).toBe(118)
  expect(new Set(elements.map(({ symbol }) => symbol)).size).toBe(118)
  expect(at(2)).toMatchObject({ symbol: "He", period: 1, group: 18 })
  expect(at(26)).toMatchObject({ symbol: "Fe", period: 4, group: 8 })
  expect(at(57)).toMatchObject({ symbol: "La", period: 6, group: null, row: 8 })
  expect(at(103)).toMatchObject({
    symbol: "Lr",
    period: 7,
    group: null,
    row: 9,
  })
  expect(at(104)).toMatchObject({ symbol: "Rf", period: 7, group: 4 })
  expect(at(103).configuration).toBe("[Rn]5f14 7s2 7p1")
  expect(at(109).predicted).toBe(true)
  expect(at(118)).toMatchObject({
    isotope: 294,
    mass: "294.21392",
    symbol: "Og",
    period: 7,
    group: 18,
    predicted: true,
  })
  expect(Object.keys(names)).toHaveLength(23)
  for (const local of Object.values(names)) {
    expect(local).toHaveLength(118)
    expect(local.every((name) => name.length > 0)).toBe(true)
  }
  expect(
    elements.every(({ family }) => Object.hasOwn(messages.families, family))
  ).toBe(true)
})

test("ranks an exact symbol or name above a substring and accepts local numerals and diacritics", () => {
  expect(searchElements(" ", names.en)).toBe(elements)
  expect(searchElements(" O ", names.en)[0]?.symbol).toBe("O")
  expect(searchElements("Iron", names.en)[0]?.symbol).toBe("Fe")
  expect(searchElements("٢٦", names.ar)).toEqual([at(26)])
  expect(searchElements("２６", names.ja)).toEqual([at(26)])
  expect(searchElements("helium", names.fr)[0]?.symbol).toBe("He")
  expect(searchElements("ガリウム", names.ja)[0]?.symbol).toBe("Ga")
  expect(searchElements("थैलियम", names.hi)[0]?.symbol).toBe("Tl")
  expect(searchElements("Nihonium", names.ms)[0]?.symbol).toBe("Nh")
  expect(searchElements("金", names["zh-CN"])[0]?.symbol).toBe("Au")
  expect(searchElements("119", names.en)).toEqual([])
  expect(searchElements("zzzz", names.en)).toEqual([])
})

test("navigates across empty spaces in the table and through visible list results", () => {
  expect(nextElement(at(1), elements, "ArrowRight", "table")).toBe(at(2))
  expect(nextElement(at(2), elements, "ArrowLeft", "table")).toBe(at(1))
  expect(nextElement(at(2), elements, "ArrowUp", "table")).toBeUndefined()
  expect(nextElement(at(2), elements, "ArrowDown", "table")).toBe(at(10))
  expect(nextElement(at(6), elements, "Home", "table")).toBe(at(1))
  expect(nextElement(at(6), elements, "End", "table")).toBe(at(118))
  expect(nextElement(at(6), elements, "Enter", "table")).toBeUndefined()
  expect(nextElement(at(1), [at(1), at(8)], "ArrowDown", "list")).toBe(at(8))
  expect(
    nextElement(at(8), [at(1), at(8)], "ArrowDown", "list")
  ).toBeUndefined()
})

test("preserves mass precision and formats orbital electron counts", () => {
  expect(formatMass(at(3).mass, "en")).toBe("6.94")
  expect(formatMass("1.0080", "de")).toBe("1,0080")
  expect(formatMass("98", "en")).toBe("98")
  expect(formatConfiguration("[Xe]6s2 4f14 5d10")).toBe("[Xe]6s² 4f¹⁴ 5d¹⁰")
})
