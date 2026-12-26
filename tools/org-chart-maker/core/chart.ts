import { parseCsv } from "@workspace/record-csv/table"

export const boxHeight = 72
export const rowGap = 42
const margin = 24
const columnGap = 20

type Person = {
  name: string
  manager: string
  role: string
  children: Person[]
  x: number
  y: number
}
export type Chart = {
  people: Person[]
  rootX: number
  width: number
  height: number
  box: number
  scale: number
}
type Result =
  | { kind: "valid"; chart: Chart }
  | { kind: "empty" }
  | { kind: "invalid" | "limit" | "roots" | "cycle" }
  | { kind: "duplicate" | "unknown"; name: string }

function labelWidth(value: string) {
  let width = 28
  for (const char of value) width += char.codePointAt(0)! > 0x2ff ? 18 : 10
  return width
}

export function analyze(text: string): Result {
  if (!text.trim()) return { kind: "empty" }
  if (text.length > 50000) return { kind: "limit" }
  // Reject characters that cannot be represented in an XML 1.0 download.
  if (
    // oxlint-disable-next-line no-control-regex
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ud800-\udfff\ufffe\uffff]/u.test(
      text
    )
  )
    return { kind: "invalid" }
  let rows: string[][]
  try {
    // Quoted CSV fields may contain tabs. Leave those to the shared reader.
    const delimiter = text.includes("\t")
      ? text.includes('"')
        ? undefined
        : "\t"
      : ","
    rows = parseCsv(text, "", undefined, delimiter).rows
  } catch {
    return { kind: "invalid" }
  }
  const members = new Map<string, Person>()
  let box = 174
  for (const row of rows) {
    const cells = row.map((cell) => cell.trim())
    const [name = "", manager = "", role = ""] = cells
    if (!cells.some(Boolean)) continue
    if (!name || row.length > 3 || row.some((v) => /[\r\n]/.test(v)))
      return { kind: "invalid" }
    if (members.size === 100 || cells.some((v) => Array.from(v).length > 60))
      return { kind: "limit" }
    if (members.has(name)) return { kind: "duplicate", name }
    members.set(name, { name, manager, role, children: [], x: 0, y: 0 })
    box = Math.max(box, labelWidth(name), labelWidth(role))
  }
  if (!members.size) return { kind: "empty" }
  const people = [...members.values()]
  let root: Person | undefined
  for (const person of people) {
    if (!person.manager) {
      if (root) return { kind: "roots" }
      root = person
      continue
    }
    const parent = members.get(person.manager)
    if (!parent) return { kind: "unknown", name: person.manager }
    parent.children.push(person)
  }
  if (!root) return { kind: "roots" }
  // Each non-root has one parent. Any cycle is disconnected from the root.
  let visited = 0
  let leaves = 0
  let height = 0
  function place(person: Person, y: number) {
    visited++
    person.y = y
    height = Math.max(height, y + boxHeight + margin)
    const children = person.children
    for (const child of children) place(child, y + boxHeight + rowGap)
    person.x = children.length
      ? (children[0]!.x + children.at(-1)!.x) / 2
      : margin + box / 2 + leaves++ * (box + columnGap)
  }
  place(root, margin)
  if (visited !== people.length) return { kind: "cycle" }
  const width = 2 * margin + leaves * box + (leaves - 1) * columnGap
  const scale =
    [3, 2, 1].find(
      (n) =>
        n * Math.max(width, height) <= 8192 &&
        n * n * width * height <= 16000000
    ) ?? 0
  return {
    kind: "valid",
    chart: { people, rootX: root.x, width, height, box, scale },
  }
}
