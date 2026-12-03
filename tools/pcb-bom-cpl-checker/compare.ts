export type InputKind = "BOM" | "CPL"
const findingOrder = [
  "bomOnly",
  "cplOnly",
  "duplicate",
  "coordinate",
  "blankReference",
  "multipleReferences",
] as const
type FindingKind = (typeof findingOrder)[number]
const designatorOrder = new Intl.Collator("en", { numeric: true })
type Finding = {
  kind: FindingKind
  file: InputKind
  ref: string
  rows: number[]
}

export type AssemblyTable = {
  refs: Map<string, { ref: string; rows: number[] }>
  findings: Finding[]
}

const referenceHeaders = [
  "designator",
  "designators",
  "reference",
  "references",
  "ref",
  "refs",
  "refdes",
  "referencedesignator",
  "referencedesignators",
  "位号",
  "元件位号",
  "位號",
  "元件位號",
]
const xHeaders = [
  "x",
  "midx",
  "posx",
  "centerx",
  "centrex",
  "centroidx",
  "positionx",
  "xposition",
  "xcoordinate",
  "x坐标",
  "x座標",
]
const yHeaders = [
  "y",
  "midy",
  "posy",
  "centery",
  "centrey",
  "centroidy",
  "positiony",
  "yposition",
  "ycoordinate",
  "y坐标",
  "y座標",
]

function column(headers: string[], aliases: string[]) {
  return headers.findIndex((header) => aliases.includes(header))
}

function normalizeHeader(value: string) {
  return value
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/\s*[[(]\s*(?:mm|cm|mil|inch|in)\s*[\])]\s*$/, "")
    .replace(/[\s_/-]+/g, "")
}

function tableHeader(rows: string[][], kind: InputKind) {
  for (const [index, row] of rows.entries()) {
    const headers = row.map(normalizeHeader)
    const ref = column(headers, referenceHeaders)
    if (ref < 0) continue
    const x = column(headers, xHeaders)
    const y = column(headers, yHeaders)
    if (kind === "BOM" || (x >= 0 && y >= 0))
      return { index, ref, x, y, width: row.length }
  }
  return null
}

function expandReference(ref: string): string[] {
  const parts = /^([a-z_]+)(\d+)[-–]([a-z_]*)(\d+)$/i.exec(ref)
  if (!parts) return [ref]
  const [, prefix, startText, endPrefix, endText] = parts
  if (endPrefix && endPrefix.toUpperCase() !== prefix!.toUpperCase())
    return [ref]
  const start = Number(startText)
  const end = Number(endText)
  if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    end < start ||
    end - start > 10000
  )
    return [ref]
  const digits = startText!.startsWith("0") ? startText!.length : 0
  return Array.from(
    { length: end - start + 1 },
    (_, offset) => prefix + String(start + offset).padStart(digits, "0")
  )
}

function isCoordinate(value: string | undefined) {
  const number = value
    ?.normalize("NFKC")
    .trim()
    .replace(/^−/, "-")
    .replace(/\s*(mm|cm|mil|inch|in)$/i, "")
    .replace(",", ".")
  return Boolean(
    number &&
    /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(number) &&
    Number.isFinite(Number(number))
  )
}

export function readAssembly(
  rows: string[][],
  kind: InputKind,
  offset = 0
): AssemblyTable | null {
  const header = tableHeader(rows, kind)
  if (!header) return null
  const refs: AssemblyTable["refs"] = new Map()
  const findings: Finding[] = []
  for (const [index, cells] of rows.entries()) {
    if (index <= header.index || !cells.some((value) => value.trim())) continue
    if (cells.slice(header.width).some((value) => value.trim()))
      throw new Error("Invalid row width")
    const row = index + 1 + offset
    const source = cells[header.ref]?.trim() ?? ""
    const refsText =
      kind === "BOM"
        ? source.replace(/([a-z_]+\d+)\s*([-–])\s*(?=[a-z_]*\d+\b)/gi, "$1$2")
        : source
    const parts = refsText.split(/[\s,;，；、]+/).filter(Boolean)
    if (!parts.length) {
      findings.push({
        kind: "blankReference",
        file: kind,
        ref: "",
        rows: [row],
      })
      continue
    }
    if (kind === "CPL" && parts.length > 1) {
      findings.push({
        kind: "multipleReferences",
        file: kind,
        ref: source,
        rows: [row],
      })
      continue
    }
    for (const ref of kind === "BOM" ? parts.flatMap(expandReference) : parts) {
      const key = ref.toUpperCase()
      const known = refs.get(key)
      if (known) known.rows.push(row)
      else refs.set(key, { ref, rows: [row] })
    }
    if (
      kind === "CPL" &&
      (!isCoordinate(cells[header.x]) || !isCoordinate(cells[header.y]))
    ) {
      findings.push({
        kind: "coordinate",
        file: kind,
        ref: source,
        rows: [row],
      })
    }
  }
  for (const entry of refs.values()) {
    if (entry.rows.length > 1) {
      findings.push({
        kind: "duplicate",
        file: kind,
        ref: entry.ref,
        rows: [...new Set(entry.rows)],
      })
    }
  }
  return { refs, findings }
}

export function compareAssembly(bom: AssemblyTable, cpl: AssemblyTable) {
  const findings = [...bom.findings, ...cpl.findings]
  let matched = 0
  for (const [key, entry] of bom.refs) {
    if (cpl.refs.has(key)) matched++
    else findings.push({ kind: "bomOnly", file: "BOM", ...entry })
  }
  for (const [key, entry] of cpl.refs) {
    if (!bom.refs.has(key))
      findings.push({ kind: "cplOnly", file: "CPL", ...entry })
  }
  findings.sort(
    (left, right) =>
      findingOrder.indexOf(left.kind) - findingOrder.indexOf(right.kind) ||
      designatorOrder.compare(left.ref, right.ref)
  )
  return { bom: bom.refs.size, cpl: cpl.refs.size, matched, findings }
}
