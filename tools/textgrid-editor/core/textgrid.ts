import type { Entry, TextGrid, Tier } from "./tiers"

// Praat reads free-standing strings, real numbers and flags. Keys and indices are comments.
// https://praat.org/manual/TextGrid_file_formats.html
const valuePattern =
  /(?<!\S)(?:![^\r\n]*|"(?:[^"]|"")*"|<(?:exists|absent)>|[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(?!\S)/gu

function invalid(): never {
  throw new Error("Invalid TextGrid")
}

export function decodeTextGrid(input: ArrayBuffer): TextGrid {
  const bytes = new Uint8Array(input)
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  return parseTextGrid(new TextDecoder(encoding, { fatal: true }).decode(input))
}

export function parseTextGrid(text: string): TextGrid {
  const values = Array.from(
    text.matchAll(valuePattern),
    ([value]) => value
  ).filter((value) => !value.startsWith("!"))
  let index = 0

  function next() {
    return values[index++] ?? invalid()
  }
  function readString() {
    const value = next()
    if (!value.startsWith('"')) invalid()
    return value.slice(1, -1).replaceAll('""', '"')
  }
  function readNumber() {
    const number = Number(next())
    if (!Number.isFinite(number)) invalid()
    return number
  }
  function readCount() {
    const number = readNumber()
    if (
      !Number.isSafeInteger(number) ||
      number < 0 ||
      number > values.length - index
    )
      invalid()
    return number
  }
  function readDomain() {
    const start = readNumber()
    const end = readNumber()
    if (end < start) invalid()
    return { start, end }
  }

  const fileType = readString()
  if (
    (fileType !== "ooTextFile" && fileType !== "ooTextFile short") ||
    readString() !== "TextGrid"
  )
    invalid()
  const grid: TextGrid = { ...readDomain(), tiers: [] }
  const exists = next()
  if (exists !== "<exists>" && exists !== "<absent>") invalid()
  const tierCount = exists === "<exists>" ? readCount() : 0
  for (let tierIndex = 0; tierIndex < tierCount; tierIndex += 1) {
    const type = readString()
    if (type !== "IntervalTier" && type !== "TextTier") invalid()
    const name = readString()
    const tier: Tier = {
      kind: type === "IntervalTier" ? "interval" : "point",
      name,
      ...readDomain(),
      entries: [],
    }
    const entryCount = readCount()
    for (let entryIndex = 0; entryIndex < entryCount; entryIndex += 1) {
      const start = readNumber()
      const end = tier.kind === "interval" ? readNumber() : start
      const previous = tier.entries.at(-1)
      if (tier.kind === "interval") {
        if (end <= start || (previous && previous.end !== start)) invalid()
      } else if (previous && start <= previous.start) invalid()
      tier.entries.push({ start, end, label: readString() })
    }
    grid.tiers.push(tier)
  }
  if (index !== values.length) invalid()
  return grid
}

function quote(value: string) {
  return `"${value.replaceAll('"', '""')}"`
}

export function formatTextGrid(grid: TextGrid) {
  function formatEntry(entry: Entry, kind: Tier["kind"]) {
    return kind === "interval"
      ? [entry.start, entry.end, quote(entry.label)]
      : [entry.start, quote(entry.label)]
  }
  return [
    'File type = "ooTextFile"',
    'Object class = "TextGrid"',
    "",
    grid.start,
    grid.end,
    "<exists>",
    grid.tiers.length,
    ...grid.tiers.flatMap((tier) => [
      quote(tier.kind === "interval" ? "IntervalTier" : "TextTier"),
      quote(tier.name),
      tier.start,
      tier.end,
      tier.entries.length,
      ...tier.entries.flatMap((entry) => formatEntry(entry, tier.kind)),
    ]),
    "",
  ].join("\n")
}
