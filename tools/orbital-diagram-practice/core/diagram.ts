export const subshells = [
  { name: "1s", orbitals: 1 },
  { name: "2s", orbitals: 1 },
  { name: "2p", orbitals: 3 },
  { name: "3s", orbitals: 1 },
  { name: "3p", orbitals: 3 },
  { name: "4s", orbitals: 1 },
  { name: "3d", orbitals: 5 },
  { name: "4p", orbitals: 3 },
] as const

export const symbols = [
  "H",
  "He",
  "Li",
  "Be",
  "B",
  "C",
  "N",
  "O",
  "F",
  "Ne",
  "Na",
  "Mg",
  "Al",
  "Si",
  "P",
  "S",
  "Cl",
  "Ar",
  "K",
  "Ca",
  "Sc",
  "Ti",
  "V",
  "Cr",
  "Mn",
  "Fe",
  "Co",
  "Ni",
  "Cu",
  "Zn",
  "Ga",
  "Ge",
  "As",
  "Se",
  "Br",
  "Kr",
]

type Occupancy = 0 | 1 | 2
type Diagram = readonly (readonly Occupancy[])[]
type Feedback =
  | { kind: "count" | "correct" }
  | { kind: "subshell" | "pairing"; subshell: string }

const nextOccupancy = [1, 2, 0] as const
const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹"
const subshellOrder = "spd"

export function emptyDiagram(): Diagram {
  return subshells.map(({ orbitals }) => Array<Occupancy>(orbitals).fill(0))
}

export function cycleOrbital(diagram: Diagram, row: number, column: number) {
  const updated = diagram.slice()
  const orbitals = diagram[row]!.slice()
  orbitals[column] = nextOccupancy[orbitals[column]!]
  updated[row] = orbitals
  return updated
}

function electronCount(row: readonly Occupancy[]): number {
  return row.reduce<number>((total, count) => total + count, 0)
}

export function totalElectrons(diagram: Diagram): number {
  return diagram.reduce((total, row) => total + electronCount(row), 0)
}

export function groundState(atomicNumber: number): Diagram {
  let remaining = atomicNumber
  return subshells.map(({ name, orbitals }) => {
    const capacity =
      name === "4s" && (atomicNumber === 24 || atomicNumber === 29)
        ? 1
        : orbitals * 2
    const count = Math.min(remaining, capacity)
    remaining -= count
    return Array.from({ length: orbitals }, (_, index): Occupancy => {
      if (index < count - orbitals) return 2
      return index < count ? 1 : 0
    })
  })
}

export function assess(diagram: Diagram, answer: Diagram): Feedback {
  if (totalElectrons(diagram) !== totalElectrons(answer))
    return { kind: "count" }

  const wrongSubshell = diagram.findIndex(
    (row, index) => electronCount(row) !== electronCount(answer[index]!)
  )
  if (wrongSubshell !== -1) {
    return { kind: "subshell", subshell: subshells[wrongSubshell]!.name }
  }

  const prematurePairing = diagram.findIndex(
    (row) => row.includes(0) && row.includes(2)
  )
  if (prematurePairing !== -1) {
    return { kind: "pairing", subshell: subshells[prematurePairing]!.name }
  }

  return { kind: "correct" }
}

export function formatConfiguration(diagram: Diagram): string {
  return subshells
    .map(({ name }, index) => ({ name, count: electronCount(diagram[index]!) }))
    .filter(({ count }) => count > 0)
    .sort(
      (a, b) =>
        Number(a.name[0]) - Number(b.name[0]) ||
        subshellOrder.indexOf(a.name.charAt(1)) -
          subshellOrder.indexOf(b.name.charAt(1))
    )
    .map(
      ({ name, count }) =>
        name +
        String(count).replace(/\d/g, (digit) =>
          superscripts.charAt(Number(digit))
        )
    )
    .join(" ")
}

export function nextChallenge(current: number, sample = Math.random()): number {
  const choice = 1 + Math.floor(sample * (symbols.length - 1))
  return choice >= current ? choice + 1 : choice
}
