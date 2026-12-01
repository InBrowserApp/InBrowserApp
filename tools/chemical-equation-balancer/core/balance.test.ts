import { describe, expect, it } from "vitest"
import { balanceEquation } from "./balance"
import { parseFormula } from "@workspace/chemical-formula"

describe("formula parsing", () => {
  it("counts nested groups, repeated elements, hydrates, and a physical state", () => {
    expect(parseFormula("K4[Fe(CN)6](s)")).toEqual(
      new Map([
        ["K", 4n],
        ["Fe", 1n],
        ["C", 6n],
        ["N", 6n],
      ])
    )
    expect(parseFormula("CuSO4·5H2O")).toEqual(
      new Map([
        ["Cu", 1n],
        ["S", 1n],
        ["O", 9n],
        ["H", 10n],
      ])
    )
    expect(parseFormula(" H₂O ")).toEqual(
      new Map([
        ["H", 2n],
        ["O", 1n],
      ])
    )
    expect(parseFormula("CH3OH")).toEqual(
      new Map([
        ["C", 1n],
        ["H", 4n],
        ["O", 1n],
      ])
    )
    expect(parseFormula("Na2CO3.H2O")).toEqual(
      new Map([
        ["Na", 2n],
        ["C", 1n],
        ["O", 4n],
        ["H", 2n],
      ])
    )
  })
  it.each([
    "",
    "H0",
    "Xx",
    "()2",
    "Ca(OH",
    "K[Fe)",
    "H2O.",
    "3H2O",
    "H2O·0H2O",
  ])("rejects malformed formula %s", (formula) => {
    expect(parseFormula(formula)).toBeNull()
  })
})

describe("chemical equation balancing", () => {
  it("preserves existing counts for comparison and finds the primitive coefficients", () => {
    expect(balanceEquation("2Fe + O2 -> Fe2O3")).toEqual({
      status: "ready",
      equation: "4Fe + 3O2 -> 2Fe2O3",
      rows: [
        { element: "Fe", before: [2n, 2n], after: [4n, 4n] },
        { element: "O", before: [2n, 3n], after: [6n, 6n] },
      ],
    })
  })

  it.each([
    ["C₂H₆ + O₂ → CO₂ + H₂O", "2C2H6 + 7O2 -> 4CO2 + 6H2O"],
    ["2H2(g) + O2(g) = 2H2O(l)", "2H2(g) + O2(g) -> 2H2O(l)"],
    ["CuSO4 . 5 H2O -> CuSO4 + H2O", "CuSO4 . 5 H2O -> CuSO4 + 5H2O"],
    ["H2 (g) + O2 (g) -> H2O (l)", "2H2 (g) + O2 (g) -> 2H2O (l)"],
    ["N2O4 ⇌ NO2", "N2O4 <=> 2NO2"],
    ["N2O4 <=> NO2", "N2O4 <=> 2NO2"],
    ["CuSO4·5H2O -> CuSO4 + H2O", "CuSO4·5H2O -> CuSO4 + 5H2O"],
    ["Ca(OH)2 + HCl -> CaCl2 + H2O", "Ca(OH)2 + 2HCl -> CaCl2 + 2H2O"],
    ["AgNO3 + NaCl -> AgCl + NaNO3", "AgNO3 + NaCl -> AgCl + NaNO3"],
    ["O2 + C3H8 -> H2O + CO2", "5O2 + C3H8 -> 4H2O + 3CO2"],
  ])("balances %s", (input, equation) => {
    expect(balanceEquation(input)).toMatchObject({ status: "ready", equation })
  })

  it.each([
    ["　", "empty"],
    ["-> H2O", "invalid"],
    ["H2 ->", "invalid"],
    ["H2O", "invalid"],
    ["H2 -> H -> H2", "invalid"],
    ["Fe+ -> Fe", "invalid"],
    ["H2 -> O2", "impossible"],
    ["H2 + H -> H3 + O2", "impossible"],
    ["H2O -> H2O2", "impossible"],
    ["H2O2 + H2O -> H2O3", "impossible"],
    ["H2 + O2 -> H2", "impossible"],
    ["H2O2 + H2O -> H2", "impossible"],
    ["C + O2 -> CO + CO2", "ambiguous"],
  ])("reports the input state for %s", (input, status) => {
    expect(balanceEquation(input)).toEqual({ status })
  })
})
