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
  const summary = [
    name(0) + " – " + name(1),
    ...sets.map(
      ({ games, breaker }, i) =>
        setName(i + 1) +
        ": " +
        games.join("–") +
        (breaker ? " (" + breaker.join("–") + ")" : "")
    ),
    ...(finished
      ? [status]
      : [
          point(0) +
            "–" +
            point(1) +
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
