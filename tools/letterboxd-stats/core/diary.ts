import Papa from "papaparse"
import { parseISODateInput } from "@workspace/calendar-date"

const columns = [
  "Date",
  "Name",
  "Year",
  "Letterboxd URI",
  "Rating",
  "Rewatch",
  "Tags",
  "Watched Date",
]

function bucket() {
  return {
    views: 0,
    days: 0,
    rewatches: 0,
    rated: 0,
    stars: 0,
    ratings: Array<number>(10).fill(0),
    months: Array<number>(12).fill(0),
  }
}
export type Diary = Map<string, ReturnType<typeof bucket>>
export type Result = Diary | "empty" | "invalid" | "limit"

export function parse(source: string): Result {
  const all = bucket()
  const groups: Diary = new Map()
  const days = new Set<string>()
  const indices = new Map<string, number>()
  let width = 0
  let error: "invalid" | "limit" | undefined
  Papa.parse<string[]>(source, {
    delimiter: ",",
    skipEmptyLines: true,
    step({ data, errors }, parser) {
      if (errors.length || (width && width !== data.length)) {
        error = "invalid"
        return parser.abort()
      }
      if (!width) {
        const headers = data.map((v) => v.trim())
        width = headers.length
        // reviews.csv has the diary fields too, but excludes unreviewed viewings.
        if (
          headers.includes("Review") ||
          columns.some(
            (key) =>
              !headers.includes(key) ||
              headers.indexOf(key) !== headers.lastIndexOf(key)
          )
        ) {
          error = "invalid"
          return parser.abort()
        }
        headers.forEach((key, i) => indices.set(key, i))
        return
      }
      if (all.views >= 100000) {
        error = "limit"
        return parser.abort()
      }
      const get = (key: string) => data[indices.get(key)!]!.trim()
      if (!get("Name")) {
        error = "invalid"
        return parser.abort()
      }
      const watched = get("Watched Date")
      const date = parseISODateInput(watched)
      const year = date ? watched.slice(0, 4) : "undated"
      const group = groups.get(year) ?? bucket()
      groups.set(year, group)
      const rating = get("Rating")
      const stars = /^(?:0\.5|[1-4](?:\.[05])?|5(?:\.0)?)$/.test(rating)
        ? Number(rating)
        : 0
      const rewatch = get("Rewatch") === "Yes"
      const first = date && !days.has(watched)
      for (const stats of [all, group]) {
        stats.views++
        if (first) stats.days++
        if (rewatch) stats.rewatches++
        if (stars) {
          stats.rated++
          stats.stars += stars
          stats.ratings[stars * 2 - 1]!++
        }
      }
      if (date) {
        days.add(watched)
        group.months[date.getUTCMonth()]!++
      }
    },
  })
  if (error) return error
  if (!width) return "invalid"
  if (!all.views) return "empty"
  const diary: Diary = new Map([["all", all]])
  for (const year of [...groups.keys()].sort(
    (a, b) => (Number(b) || 0) - (Number(a) || 0)
  ))
    diary.set(year, groups.get(year)!)
  return diary
}
