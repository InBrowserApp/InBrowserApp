import { parseDecimalText } from "@workspace/localized-number"

export const example = "23 28 31 32 32 37 40 46 49 55"

export function decimalComma(lang: string) {
  return new Intl.NumberFormat(lang).format(1.1).includes(",")
}

// Store thousandths so choosing the finest necessary place never depends on
// a floating-point remainder. A median can be a half-thousandth.
export function parseSample(text: string, lang: string) {
  if (text.length > 12000) return { kind: "limit" } as const
  const separator = decimalComma(lang)
    ? /[ \t\r\n;؛；　]+/
    : /[ \t\r\n;؛；　,،，]+/
  const tokens = text.trim().split(separator).filter(Boolean)
  if (tokens.length > 500) return { kind: "limit" } as const
  const values: number[] = []
  for (const token of tokens) {
    const parsed = parseDecimalText(token.replaceAll("−", "-"), lang, {
      allowGrouping: false,
    })
    if (
      parsed.kind !== "valid" ||
      !/^[+-]?\d{1,7}(?:\.\d{0,3})?$/.test(parsed.value)
    )
      return { kind: "invalid", position: values.length + 1 } as const
    values.push(Math.round(Number(parsed.value) * 1000) || 0)
  }
  return { kind: "valid", values: values.sort((a, b) => a - b) } as const
}

function summary(values: number[]) {
  const count = values.length
  const middle = Math.floor(count / 2)
  return {
    count,
    min: values[0]! / 1000,
    median: (values[middle]! + values[Math.floor((count - 1) / 2)]!) / 2000,
    max: values[count - 1]! / 1000,
  }
}

type Row = {
  stem: string
  range: string
  a: string
  b: string
}

// Give −0 its own position immediately before 0 on the shared axis.
function stemCode(n: number) {
  return n < 0 ? -1 - Math.floor(-n / 10) : Math.floor(n / 10)
}

function stemLabel(code: number) {
  return code < 0 ? "−" + (-code - 1) : String(code)
}

export function makePlot(a: number[], b: number[], split: boolean) {
  const all = a.concat(b)
  const scale = [1000, 100, 10, 1].find((s) => all.every((n) => n % s === 0))!
  const groups = new Map<number, { a: number[]; b: number[] }>()
  for (const side of ["a", "b"] as const) {
    for (const value of side === "a" ? a : b) {
      const n = value / scale
      const code = stemCode(n)
      const group = groups.get(code) ?? { a: [], b: [] }
      group[side].push(Math.abs(n) % 10)
      groups.set(code, group)
    }
  }
  const rows: (Row | null)[] = []
  function append(code: number) {
    const group = groups.get(code)
    const ranges = split ? (code < 0 ? ["5–9", "0–4"] : ["0–4", "5–9"]) : [""]
    for (const range of ranges) {
      const keep = (digit: number) =>
        !range || (range === "0–4" ? digit < 5 : digit >= 5)
      rows.push({
        stem: stemLabel(code),
        range,
        a: group?.a.filter(keep).join(" ") ?? "",
        b: group?.b.filter(keep).join(" ") ?? "",
      })
    }
  }
  let previous: number | undefined
  for (const code of [...groups.keys()].sort((x, y) => x - y)) {
    if (previous !== undefined) {
      if (code - previous > 3) rows.push(null)
      else for (let i = previous + 1; i < code; i++) append(i)
    }
    append(code)
    previous = code
  }
  const value = a.find((n) => n !== 0) ?? b.find((n) => n !== 0) ?? 0
  const n = value / scale
  return {
    rows,
    unit: scale / 1000,
    key: {
      stem: stemLabel(stemCode(n)),
      leaf: Math.abs(n) % 10,
      value: value / 1000,
    },
    a: summary(a),
    b: b.length ? summary(b) : null,
  }
}
export type Plot = ReturnType<typeof makePlot>
