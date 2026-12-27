export const limit = 256 * 1024
const second = 1_000_000

// Work in integer microseconds, including at whole-second boundaries.
function seconds(raw: string, offset = 0) {
  const match = /^(\d+)(?:[.,](\d{1,6}))?$/.exec(raw)
  if (!match) return
  const value =
    (offset + Number(match[1])) * second +
    Number((match[2] ?? "").padEnd(6, "0"))
  return Number.isSafeInteger(value) && value < 1e15 ? value : undefined
}
function time(raw: string) {
  const match = /^(\d+):(?:([0-5]\d):)?([0-5]\d(?:[.,]\d+)?)$/.exec(raw)
  if (!match) return
  const [, first, minutes, secs] = match
  const offset =
    minutes === undefined
      ? Number(first) * 60
      : Number(first) * 3600 + Number(minutes) * 60
  return seconds(secs!, offset)
}
function stamp(value: number, short: boolean) {
  const whole = Math.floor(value / second)
  const hours = Math.floor(whole / 3600)
  const pad = (n: number) => String(n).padStart(2, "0")
  const fraction = short
    ? ""
    : String(value % second)
        .padStart(6, "0")
        .replace(/0+$/, "")
  return (
    (hours ? hours + ":" : "") +
    pad(Math.floor(whole / 60) % 60) +
    ":" +
    pad(whole % 60) +
    (fraction ? "." + fraction : "")
  )
}
function decimal(value: number) {
  return (
    Math.floor(value / second) + "." + String(value % second).padStart(6, "0")
  )
}
function label(line: string) {
  const fields = line.split("\t", 4)
  if (fields.length < 2 || fields.length > 3) return
  return {
    start: seconds(fields[0]!.trim()),
    end: seconds(fields[1]!.trim()),
    title: fields[2] ?? "",
  }
}
function note(line: string) {
  const split = line.search(/[ \t]/)
  const token = split < 0 ? line : line.slice(0, split)
  // Bound Unicode normalization to a time range, never the title.
  if (token.length > 64) return
  const normalized = token
    .normalize("NFKC")
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (d) =>
      String(d.charCodeAt(0) % 16)
    )
  const range = normalized.split(/[-–]/)
  if (range.length > 2) return
  const start = time(range[0]!)
  const end = range.length === 1 ? start : time(range[1]!)
  return { start, end, title: split < 0 ? "" : line.slice(split + 1) }
}
export function convert(source: string, compact: boolean) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  const output: string[] = []
  let fromLabels: boolean | undefined
  let previous = -1
  let check = false
  for (const [index, raw] of source.split(/\r\n?|\n/).entries()) {
    const line = raw.replace(/^[ \uFEFF]+/, "")
    if (!line.trim()) continue
    const record = index + 1
    if (line.startsWith("\\")) return { error: "spectral", record } as const
    fromLabels ??= !/[:：]/.test(line.split(/\s/, 1)[0]!)
    const row = fromLabels ? label(line) : note(line)
    if (
      row?.start === undefined ||
      row.end === undefined ||
      /[\p{Cc}\u2028\u2029]/u.test(row.title)
    )
      return { error: "invalid", record } as const
    const { start, end, title } = row
    if (end < start) return { error: "reversed", record } as const
    if (fromLabels) {
      const whole = Math.floor(start / second)
      if (whole <= previous || !title.trim()) check = true
      previous = whole
      const range = !compact && start !== end ? "–" + stamp(end, false) : ""
      output.push(stamp(start, compact) + range + (title ? " " + title : ""))
    } else output.push(decimal(start) + "\t" + decimal(end) + "\t" + title)
  }
  if (!output.length) return null
  return {
    text: output.join("\n") + "\n",
    count: output.length,
    format: fromLabels ? (compact ? "chapters" : "times") : "labels",
    check,
  } as const
}
