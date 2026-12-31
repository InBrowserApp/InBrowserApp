import Papa from "papaparse"

function totals() {
  return {
    count: 0,
    distanceMm: 0,
    movingMs: 0,
    gainMm: 0,
    withDistance: 0,
    withTime: 0,
    withGain: 0,
  }
}
export type Stats = ReturnType<typeof totals>
export type History = {
  years: Map<string, Map<string, Stats>>
  skipped: number
}
export type Result = History | "empty" | "limit" | "invalid"

function measurement(raw: string) {
  const s = raw.trim()
  if (!/^\d+(?:[.,]\d+)?$/.test(s)) return
  const n = Number(s.replace(",", "."))
  // Integer millimeters and milliseconds keep totals independent of row order.
  // Even at 100,000 rows the sum stays below Number.MAX_SAFE_INTEGER.
  return n <= 80_000_000 ? Math.round(n * 1000) : undefined
}

// Strava's export repeats the display headings in the raw measurement block.
// Anchor on both pairs so the header language and optional intervening fields don't matter.
function rawDistance(header: string[]) {
  const h = header.map((v) => v.trim())
  const d = h.lastIndexOf(h[6]!)
  if (
    d < 10 ||
    !h[d + 3] ||
    !h[d - 1] ||
    !h[5] ||
    !h[6] ||
    h[5] === h[6] ||
    h[d - 2] !== h[5]
  )
    return -1
  if (
    h.indexOf(h[6]!, 7) !== d ||
    h.indexOf(h[5]!, 6) !== d - 2 ||
    h.lastIndexOf(h[5]!) !== d - 2
  )
    return -1
  return d
}

export function parse(text: string): Result {
  const years: History["years"] = new Map()
  const types = new Set<string>()
  let skipped = 0
  let count = 0
  let width = 0
  let d = 0
  let error: "invalid" | "limit" | undefined
  Papa.parse<string[]>(text, {
    delimiter: ",",
    skipEmptyLines: true,
    step({ data, errors }, parser) {
      if (errors.length || (width && data.length !== width)) {
        error = "invalid"
        return parser.abort()
      }
      if (!width) {
        width = data.length
        d = rawDistance(data)
        if (d < 0) {
          error = "invalid"
          parser.abort()
        }
        return
      }
      const sport = data[3]!.trim().replace(/\s+/g, " ")
      if (++count > 100000 || sport.length > 128) {
        error = "limit"
        return parser.abort()
      }
      const year = data[1]!.match(/(?<!\d)[12]\d{3}(?!\d)/)?.[0]
      if (!year || !sport || !/^\d+$/.test(data[0]!.trim())) {
        skipped++
        return
      }
      types.add(sport)
      if (types.size > 500) {
        error = "limit"
        return parser.abort()
      }
      const sports = years.get(year) ?? new Map<string, Stats>()
      years.set(year, sports)
      const stats = sports.get(sport) ?? totals()
      sports.set(sport, stats)
      stats.count++
      const distance = measurement(data[d]!)
      const moving = measurement(data[d - 1]!)
      const gain = measurement(data[d + 3]!)
      if (distance !== undefined) {
        stats.distanceMm += distance
        stats.withDistance++
      }
      if (moving !== undefined) {
        stats.movingMs += moving
        stats.withTime++
      }
      if (gain !== undefined) {
        stats.gainMm += gain
        stats.withGain++
      }
    },
  })
  if (error) return error
  if (!width) return "invalid"
  return years.size ? { years, skipped } : "empty"
}

function add(target: Stats, stats: Stats) {
  for (const key of Object.keys(stats) as (keyof Stats)[])
    target[key] += stats[key]
}
export function report({ years }: History, year: string, sport: string) {
  const byYear = new Map<string, Stats>()
  const bySport = new Map<string, Stats>()
  const total = totals()
  for (const [y, sports] of years) {
    if (year && y !== year) continue
    for (const [s, stats] of sports) {
      const group = bySport.get(s) ?? totals()
      add(group, stats)
      bySport.set(s, group)
      if (sport && s !== sport) continue
      add(total, stats)
      const annual = byYear.get(y) ?? totals()
      add(annual, stats)
      byYear.set(y, annual)
    }
  }
  return {
    total,
    byYear: [...byYear].sort(([a], [b]) => Number(b) - Number(a)),
    bySport: [...bySport].sort((a, b) => b[1].count - a[1].count),
  }
}
