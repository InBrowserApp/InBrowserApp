import type english from "../messages/en.json"
import { parseDecimalText } from "@workspace/localized-number"

export const initial = {
  holes: 18,
  players: 2,
  names: ["", "", "", ""],
  pars: Array<number>(18).fill(4),
  scores: Array.from({ length: 18 }, () => ["", "", "", ""]),
}
export type Round = typeof initial
function strings(row: unknown): row is string[] {
  return (
    Array.isArray(row) &&
    row.length === 4 &&
    row.every(
      (value) =>
        typeof value === "string" && value.length <= 32 && !/[\r\n]/.test(value)
    )
  )
}
export function restore(raw: string | null): Round {
  if (!raw) return initial
  try {
    const r = JSON.parse(raw)
    if (
      [9, 18].includes(r?.holes) &&
      [1, 2, 3, 4].includes(r.players) &&
      strings(r.names) &&
      Array.isArray(r.pars) &&
      r.pars.length === 18 &&
      r.pars.every((v: number) => Number.isInteger(v) && v >= 1 && v <= 9) &&
      Array.isArray(r.scores) &&
      r.scores.length === 18 &&
      r.scores.every(strings)
    )
      return r
  } catch {
    // An unreadable saved round should not prevent entering new scores.
  }
  return initial
}
function strokes(raw: string, lang: string) {
  const value = parseDecimalText(
    raw.replace(/[０-９]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (value.kind === "empty") return null
  if (
    value.kind === "valid" &&
    /^\d+$/.test(value.value) &&
    Number(value.value) >= 1 &&
    Number(value.value) <= 99
  )
    return Number(value.value)
  return NaN
}
export function summarize(round: Round, lang: string) {
  const rows = round.scores
    .slice(0, round.holes)
    .map((row) => row.slice(0, round.players).map((raw) => strokes(raw, lang)))
  const players = round.names.slice(0, round.players).map((name, j) => {
    let played = 0,
      par = 0,
      front = 0,
      back = 0
    rows.forEach((row, i) => {
      const score = row[j]!
      if (score === null) return
      played++
      par += round.pars[i]!
      if (i < 9) front += score
      else back += score
    })
    const total = front + back
    return {
      name: name.trim(),
      played,
      front,
      back,
      total,
      relative: total - par,
    }
  })
  return { rows, players, invalid: players.some((p) => Number.isNaN(p.total)) }
}

export function scorecard(round: Round, lang: string, m: typeof english) {
  const { players, rows, invalid } = summarize(round, lang)
  const num = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const label = (i: number) => m.name.replace("{n}", num(i + 1))
  const names = players.map((p, i) => p.name || label(i))
  const value = (n: number) => (n ? num(n) : "—")
  const totals = players.map((p) => [
    Number.isNaN(p.total) ? "—" : num(p.played) + "/" + num(round.holes),
    value(p.total),
    !p.played || Number.isNaN(p.total)
      ? "—"
      : (p.relative > 0 ? "+" : "") + num(p.relative),
  ])
  const halves =
    round.holes === 9 ? (["front"] as const) : (["front", "back"] as const)
  const copy =
    invalid || !players.some((p) => p.played)
      ? ""
      : [
          [m.player, m.played, m.total, m.relative],
          ...totals.map((t, i) => [names[i], ...t]),
          ...halves.flatMap((half, k) => [
            [m.hole, m.par, ...names],
            ...rows
              .slice(k * 9, k * 9 + 9)
              .map((row, j) => [
                num(k * 9 + j + 1),
                num(round.pars[k * 9 + j]!),
                ...row.map((n) => (n === null ? "—" : num(n))),
              ]),
            [m[half], "", ...players.map((p) => value(p[half]))],
          ]),
        ]
          .map((row) => row.join(" · "))
          .join("\n")
  return { players, rows, invalid, num, label, names, value, totals, copy }
}
