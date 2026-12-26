import { score, type Match, type Player } from "./core/tennis"
import type english from "./messages/en.json"
export function scoreDisplay(board: Match, m: typeof english) {
  const { sets, points, won, winner, server, deuce, advantage, tiebreak } =
    score(board.history, board.first)
  const finished = winner !== null
  const fallback = [m.first, m.second]
  const name = (i: Player) => board.names[i].trim() || fallback[i]!
  const setName = (n: number) => m.set.replace("{n}", String(n))
  function point(i: Player) {
    if (finished) return String(won[i])
    if (tiebreak) return String(points[i])
    if (advantage === i) return m.ad
    return ["0", "15", "30", "40"][Math.min(3, points[i])]!
  }
  const status = finished
    ? m.winner + " · " + name(winner)
    : tiebreak
      ? m.tiebreak
      : deuce
        ? m.deuce
        : advantage !== null
          ? m.advantage + " · " + name(advantage)
          : setName(sets.length)
  // Keep scores in player order when pasted into a right-to-left paragraph.
  const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(
    m.format + name(0) + name(1)
  )
  const pair = (value: string) => (rtl ? `\u2066${value}\u2069` : value)
  const player = (i: Player) => (rtl ? `\u2068${name(i)}\u2069` : name(i))
  const summary = [
    pair(player(0) + " – " + player(1)),
    ...sets.map(({ games, breaker }, i) => {
      const result =
        games.join("–") + (breaker ? " (" + breaker.join("–") + ")" : "")
      return setName(i + 1) + ": " + pair(result)
    }),
    ...(finished
      ? [status]
      : [
          pair(point(0) + "–" + point(1)) +
            (tiebreak || deuce || advantage !== null ? " · " + status : ""),
          m.server + " · " + name(server),
        ]),
  ].join("\n")
  return {
    sets,
    winner,
    server,
    finished,
    fallback,
    name,
    setName,
    point,
    status,
    summary,
  }
}
