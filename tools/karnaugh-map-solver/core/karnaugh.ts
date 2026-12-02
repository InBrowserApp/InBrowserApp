const variableCounts = [2, 3, 4] as const
const variableNames = ["A", "B", "C", "D"] as const
type Variables = (typeof variableCounts)[number]
type Cell = "0" | "1" | "X"
type Form = "sop" | "pos"

type Group = {
  term: string
  indexes: number[]
  literals: number
}
type Candidate = Group & { coverage: number }
type Cover = { groups: Candidate[]; literals: number }

function blankTable(variables: Variables): Cell[] {
  return Array<Cell>(1 << variables).fill("0")
}

const exampleIndexes: Record<Variables, number[]> = {
  2: [1, 2],
  3: [1, 3, 5, 7],
  4: [0, 2, 5, 7, 8, 10, 13, 15],
}

function exampleTable(variables: Variables): Cell[] {
  const table = blankTable(variables)
  for (const index of exampleIndexes[variables]) table[index] = "1"
  return table
}

const nextCell: Record<Cell, Cell> = { "0": "1", "1": "X", X: "0" }

function cellBits(value: number, count: number): string {
  return value.toString(2).padStart(count, "0")
}

function grayValues(bits: number) {
  return Array.from({ length: 1 << bits }, (_, index) => index ^ (index >> 1))
}

function mapAxes(variables: Variables) {
  const rowBits = Math.floor(variables / 2)
  const columnBits = variables - rowBits
  return {
    rowBits,
    columnBits,
    rows: grayValues(rowBits),
    columns: grayValues(columnBits),
  }
}

function formatTerm(
  variables: Variables,
  care: number,
  pattern: number,
  form: Form
) {
  const literals = variableNames.slice(0, variables).flatMap((name, index) => {
    const bit = 1 << (variables - index - 1)
    if (!(bit & care)) return []
    const isSet = Boolean(bit & pattern)
    const negated = form === "sop" ? !isSet : isSet
    return [name + (negated ? "'" : "")]
  })
  if (!literals.length) return { term: form === "sop" ? "1" : "0", literals: 0 }
  const term =
    form === "sop"
      ? literals.join("")
      : literals.length === 1
        ? literals[0]!
        : `(${literals.join(" + ")})`
  return { term, literals: literals.length }
}

function findCover(target: number, candidates: Candidate[]) {
  const memo = new Map<number, Cover>([[0, { groups: [], literals: 0 }]])

  function choose(remaining: number): Cover {
    const cached = memo.get(remaining)
    if (cached) return cached

    const first = remaining & -remaining
    let best: Cover | undefined
    for (const group of candidates) {
      if (!(group.coverage & first)) continue
      const tail = choose(remaining & ~group.coverage)
      const terms = tail.groups.length + 1
      const literals = group.literals + tail.literals
      if (
        !best ||
        terms < best.groups.length ||
        (terms === best.groups.length && literals < best.literals)
      ) {
        best = { groups: [group, ...tail.groups], literals }
      }
    }
    // The single cell for each required output is always an eligible group.
    memo.set(remaining, best!)
    return best!
  }

  return choose(target).groups
}

function minimize(variables: Variables, cells: Cell[], form: Form) {
  const required = form === "sop" ? "1" : "0"
  const target = cells.reduce(
    (bits, value, index) => (value === required ? bits | (1 << index) : bits),
    0
  )
  if (!target)
    return { expression: form === "sop" ? "0" : "1", groups: [] as Group[] }

  const candidates: Candidate[] = []
  // A cube fixes some variables and allows the remaining variables to vary.
  for (let care = 0; care < cells.length; care++) {
    for (let pattern = 0; pattern < cells.length; pattern++) {
      if (pattern & ~care) continue
      const indexes = cells.flatMap((_, index) =>
        (index & care) === pattern ? [index] : []
      )
      if (
        indexes.some(
          (index) => cells[index] !== required && cells[index] !== "X"
        )
      )
        continue

      const coverage =
        indexes.reduce((bits, index) => bits | (1 << index), 0) & target
      if (coverage)
        candidates.push({
          ...formatTerm(variables, care, pattern, form),
          indexes,
          coverage,
        })
    }
  }

  const groups: Group[] = findCover(target, candidates)
  return {
    expression: groups
      .map(({ term }) => term)
      .join(form === "sop" ? " + " : ""),
    groups,
  }
}

export {
  blankTable,
  cellBits,
  exampleTable,
  mapAxes,
  minimize,
  nextCell,
  variableCounts,
  variableNames,
}
export type { Cell, Form, Variables }
