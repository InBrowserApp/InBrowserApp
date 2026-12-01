import { parseFormula } from "@workspace/chemical-formula"

import { atomicWeights } from "./atomic-weights"

export function calculateMolarMass(source: string) {
  const formula = source.trim()
  if (!formula) return { status: "empty" } as const

  const counts = parseFormula(formula)
  if (!counts) return { status: "invalid" } as const

  const missing: string[] = []
  const contributions: { element: string; atoms: bigint; mass: number }[] = []
  let total = 0
  for (const [element, atoms] of counts) {
    const weight = atomicWeights[element]
    if (weight === undefined) {
      missing.push(element)
      continue
    }
    const mass = weight * Number(atoms)
    contributions.push({ element, atoms, mass })
    total += mass
  }
  if (missing.length > 0) return { status: "unavailable", missing } as const
  if (!Number.isFinite(total)) return { status: "invalid" } as const

  return {
    status: "ready",
    total,
    elements: contributions.map(({ element, atoms, mass }) => ({
      element,
      atoms,
      massFraction: mass / total,
    })),
  } as const
}

export function convertAmount(
  input: number,
  molarMass: number,
  from: "mass" | "amount"
) {
  const result = from === "mass" ? input / molarMass : input * molarMass
  return input >= 0 && Number.isFinite(result) && (input === 0 || result !== 0)
    ? result
    : null
}
