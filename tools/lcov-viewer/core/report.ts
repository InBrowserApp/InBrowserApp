type Source = {
  version?: string
  hits: Map<number, boolean>
  checksums: Map<number, string>
}
type Coverage = { covered: number; total: number }
type Entry = Coverage & { path: string; missed: string }
export type Report = Coverage & { files: Entry[] }
export type Result =
  | Report
  | { error: "error" | "invalid" | "conflict" | "large" | "empty" }

function summarize(path: string, { hits }: Source): Entry {
  const missed: number[] = []
  for (const [line, hit] of hits) if (!hit) missed.push(line)
  missed.sort((a, b) => a - b)
  const ranges: string[] = []
  for (let i = 0; i < missed.length; i++) {
    const start = missed[i]!
    while (missed[i + 1] === missed[i]! + 1) i++
    ranges.push(start === missed[i] ? String(start) : start + "-" + missed[i])
  }
  return {
    path,
    total: hits.size,
    covered: hits.size - missed.length,
    missed: ranges.join(", "),
  }
}

export async function readReport(file: File): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return { error: "large" }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  const sources = new Map<string, Source>()
  let source: Source | undefined
  const invalid = { error: "invalid" } as const
  // Scan one record at a time without allocating an array for the entire trace.
  for (const [line] of text.matchAll(/[^\r\n]+/g)) {
    if (line.startsWith("#") || !line.trim()) continue
    if (!source) {
      if (line.startsWith("TN:")) continue
      if (!/^[SK]F:/.test(line)) return invalid
      const path = line.slice(3)
      if (!path.trim()) return invalid
      source = sources.get(path)
      if (!source) {
        if (sources.size >= 50000) return { error: "large" }
        source = { hits: new Map(), checksums: new Map() }
        sources.set(path, source)
      }
    } else if (line === "end_of_record") {
      source = undefined
    } else if (line.startsWith("VER:")) {
      const version = line.slice(4)
      if (source.version !== undefined && source.version !== version)
        return { error: "conflict" }
      source.version = version
    } else if (line.startsWith("DA:")) {
      const match = /^DA:(\d+),(\d+)(?:,([^,]+))?$/.exec(line)
      if (!match) return invalid
      const n = Number(match[1])
      if (!Number.isSafeInteger(n) || n === 0) return invalid
      const checksum = match[3]
      if (checksum) {
        const prior = source.checksums.get(n)
        if (prior && prior !== checksum) return { error: "conflict" }
        source.checksums.set(n, checksum)
      }
      source.hits.set(n, Number(match[2]) > 0 || source.hits.get(n) === true)
    } else if (
      !/^(?:FN|FNL|FNA|FNDA|FNF|FNH|BRDA|BRF|BRH|MCDC|MCDCF|MCDCH|LF|LH):/.test(
        line
      )
    )
      return invalid
  }
  if (source) return invalid
  const files: Entry[] = []
  let total = 0,
    covered = 0
  for (const [path, data] of sources) {
    if (!data.hits.size) continue
    const file = summarize(path, data)
    files.push(file)
    total += file.total
    covered += file.covered
  }
  if (!total) return { error: "empty" }
  files.sort((a, b) => a.covered * b.total - b.covered * a.total)
  return { files, total, covered }
}
