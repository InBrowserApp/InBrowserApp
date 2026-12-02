import properties from "../data/properties.json"
import type English from "../messages/en.json"

export type Messages = Omit<typeof English, "article">
export type Family = keyof Messages["families"]
export type View = "table" | "list"

// CIAAW supplies abridged standard weights and NIST supplies selected isotope masses.
// Configurations and families come from PubChem, with the NIST ground state for Lr.
// IUPAC's 18-column layout shows both inner transition series below the table.
const gaps = (count: number) => Array<null>(count).fill(null)
const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index)

const rows = [
  [1, ...gaps(16), 2],
  [3, 4, ...gaps(10), ...range(5, 10)],
  [11, 12, ...gaps(10), ...range(13, 18)],
  range(19, 36),
  range(37, 54),
  [55, 56, null, ...range(72, 86)],
  [87, 88, null, ...range(104, 118)],
  [null, null, ...range(57, 71), null],
  [null, null, ...range(89, 103), null],
]

const placements = new Map<
  number,
  { row: number; column: number; period: number; group: number | null }
>()
rows.forEach((row, rowIndex) => {
  row.forEach((number, columnIndex) => {
    if (number === null) return
    const series = rowIndex >= 7
    placements.set(number, {
      row: rowIndex + 1,
      column: columnIndex + 1,
      period: series ? rowIndex - 1 : rowIndex + 1,
      group: series ? null : columnIndex + 1,
    })
  })
})

export const elements = properties.map((property, index) => {
  const number = index + 1
  return {
    ...property,
    family: property.family as Family,
    number,
    ...placements.get(number)!,
  }
})
export type Element = (typeof elements)[number]

const regionalDigits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"

function normalize(text: string) {
  return text
    .normalize("NFKD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .toLowerCase()
    .trim()
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (digit) =>
      String(regionalDigits.indexOf(digit) % 10)
    )
}

export function searchElements(query: string, names: string[]) {
  const term = normalize(query)
  if (term === "") return elements
  if (/^\d+$/.test(term))
    return elements.filter(({ number }) => number === Number(term))
  const exact: Element[] = []
  const partial: Element[] = []
  for (const element of elements) {
    const symbol = element.symbol.toLowerCase()
    const name = normalize(names[element.number - 1]!)
    if (term === symbol || term === name) exact.push(element)
    else if (symbol.includes(term) || name.includes(term)) partial.push(element)
  }
  return [...exact, ...partial]
}

const arrows = {
  ArrowLeft: { axis: "column", step: -1 },
  ArrowRight: { axis: "column", step: 1 },
  ArrowUp: { axis: "row", step: -1 },
  ArrowDown: { axis: "row", step: 1 },
} as const

export function nextElement(
  current: Element,
  options: Element[],
  key: string,
  view: View
) {
  if (key === "Home") return options[0]
  if (key === "End") return options.at(-1)
  if (!Object.hasOwn(arrows, key)) return
  const { axis, step } = arrows[key as keyof typeof arrows]
  if (view === "list") return options[options.indexOf(current) + step]

  const aligned = axis === "row" ? "column" : "row"
  return options
    .filter(
      (candidate) =>
        candidate[aligned] === current[aligned] &&
        (candidate[axis] - current[axis]) * step > 0
    )
    .sort((a, b) => (a[axis] - b[axis]) * step)[0]
}

export function formatConfiguration(configuration: string) {
  const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹"
  return configuration.replace(
    /(\d[spdf])(\d+)/g,
    (_, shell: string, electrons: string) =>
      shell +
      Array.from(electrons, (digit) => superscripts[Number(digit)]!).join("")
  )
}

export function formatMass(mass: string, language: string) {
  const precision = mass.split(".")[1]?.length ?? 0
  return new Intl.NumberFormat(language, {
    useGrouping: false,
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(Number(mass))
}
