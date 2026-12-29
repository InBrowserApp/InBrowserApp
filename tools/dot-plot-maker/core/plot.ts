import { readCell, splitCells } from "@workspace/localized-number/cells"

export const sample = {
  list: "1 2 2 3 3 3 4 4 4 4 4 5 5 5 6 6 8",
  pairs: "1 1\n2 2\n3 3\n4 5\n5 3\n6 2\n8 1",
}

export function plot(text: string, mode: keyof typeof sample, lang: string) {
  if (text.length > 12000) return "limit"
  const format = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const decimalComma = format(1.1).includes(",")
  // A pasted column such as 1,000 then 2,000 could double the sample size.
  if (
    mode === "list" &&
    !decimalComma &&
    /(?:^|[\s;؛；])[-+−＋－]?\p{Nd}{1,3}(?:[,，]\p{Nd}{2,3})*[,，]\p{Nd}{3}(?:[.．٫]\p{Nd}*)?(?=$|[\s;؛；])/u.test(
      text.replace(/\p{Bidi_Control}/gu, "")
    )
  )
    return "grouping"
  const separator = decimalComma ? /[ \t\r\n;؛；　]+/ : /[ \t\r\n;؛；　,،，]+/
  const lines =
    mode === "pairs" ? text.split(/\r\n?|\n/) : text.split(separator)
  const counts = new Map<number, number>()
  let total = 0
  for (const line of lines) {
    if (!line.trim() && !line.includes("\t")) continue
    let raw = line
    let frequency = 1
    if (mode === "pairs") {
      const cells = splitCells(line, 3)
      if (cells.length !== 2) return "invalid"
      raw = cells[0]!
      const n = readCell(cells[1]!, lang)
      if (!n || !/^\+?\d+$/.test(n)) return "invalid"
      frequency = Number(n)
    }
    const value = readCell(raw, lang)
    if (!value || !/^[-+]?\d{1,7}(?:\.\d{0,3})?$/.test(value)) return "invalid"
    if (!frequency) continue
    // Thousandths keep positions and gaps exact when decimals repeat.
    const key = Math.round(Number(value) * 1000)
    const count = (counts.get(key) ?? 0) + frequency
    total += frequency
    if (total > 500 || count > 100) return "limit"
    counts.set(key, count)
  }
  if (!total) return "empty"
  const keys = [...counts.keys()].sort((a, b) => a - b)
  const min = keys[0]!
  const span = keys.at(-1)! - min
  const ticks =
    span <= 12000 && keys.every((k) => k % 1000 === 0)
      ? Array.from({ length: span / 1000 + 1 }, (_, i) => min + i * 1000)
      : keys
  const labels = ticks.map((k) => format(k / 1000))
  const peak = Math.max(...counts.values())
  const digits = Math.max(
    2,
    String(peak).length,
    ...labels.map((l) => l.length)
  )
  const spacing = digits * 13 + 12
  const gap = Math.min(...ticks.slice(1).map((k, i) => k - ticks[i]!))
  const padding = Math.max(36, spacing / 2)
  const width = Math.max(480, Math.ceil((span / gap) * spacing + 2 * padding))
  if (width > 3000) return "dense"
  const rows = ticks.map((k, i) => ({
    label: labels[i]!,
    count: counts.get(k) ?? 0,
    x: span ? padding + ((k - min) / span) * (width - 2 * padding) : width / 2,
  }))
  return { rows, width, total, peak }
}
