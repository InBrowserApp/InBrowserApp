import { parseDecimalText } from "@workspace/localized-number"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"
import type english from "../messages/en.json"

export type Scores = Record<string, [string, string]>
export const columns = [
  "played",
  "wins",
  "draws",
  "losses",
  "gf",
  "ga",
  "gd",
  "points",
] as const
export type Row = Record<(typeof columns)[number], number> & {
  index: number
  rank: number
}
type Match = {
  key: string
  a: number
  b: number
  score: [string, string]
  invalid?: [boolean, boolean]
  issue?: "invalid" | "partial"
}

function goals(raw: string, lang: string) {
  const parsed = parseDecimalText(
    raw.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind === "empty") return null
  return parsed.kind === "valid" &&
    /^\d+$/.test(parsed.value) &&
    Number(parsed.value) <= 99
    ? Number(parsed.value)
    : NaN
}

function record(row: Row, scored: number, conceded: number) {
  row.played++
  row.gf += scored
  row.ga += conceded
  row.gd += scored - conceded
  if (scored > conceded) {
    row.wins++
    row.points += 3
  } else if (scored === conceded) {
    row.draws++
    row.points++
  } else row.losses++
}

function compare(a: Row, b: Row) {
  return b.points - a.points || b.gd - a.gd || b.gf - a.gf
}

export function standings(count: number, scores: Scores, lang: string) {
  const rows = Array.from({ length: count }, (_, index) => ({
    index,
    rank: 1,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    points: 0,
  }))
  const matches: Match[] = []
  let done = 0
  for (let a = 0; a < count; a++) {
    for (let b = a + 1; b < count; b++) {
      const key = a + "-" + b
      const match: Match = { key, a, b, score: scores[key] ?? ["", ""] }
      matches.push(match)
      const x = goals(match.score[0], lang)
      const y = goals(match.score[1], lang)
      if (Number.isNaN(x) || Number.isNaN(y)) {
        match.issue = "invalid"
        match.invalid = [Number.isNaN(x), Number.isNaN(y)]
      } else if (x === null || y === null) {
        if (x !== y) {
          match.issue = "partial"
          match.invalid = [x === null, y === null]
        }
      } else {
        record(rows[a]!, x, y)
        record(rows[b]!, y, x)
        done++
      }
    }
  }
  rows.sort(compare)
  rows.forEach((row, i) => {
    const prev = rows[i - 1]
    row.rank = prev && !compare(prev, row) ? prev.rank : i + 1
  })
  return { rows, matches, done }
}

export function csv(rows: Row[], names: string[], m: typeof english) {
  return writeCsv(
    [m.rank, m.team, ...columns.map((key) => m[key])],
    rows.map((row) => [
      row.rank,
      guardCsvDelimiters(names[row.index]!),
      ...columns.map((key) => row[key]),
    ]),
    /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
  )
}
