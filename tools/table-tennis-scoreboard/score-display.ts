import { score, type Match, type Player } from "./core/match"
import type english from "./messages/en.json"
export function scoreDisplay(board: Match, m: typeof english) {
  const { games, points, won, winner, server, swapped, changeEnds, deuce } =
    score(board)
  const finished = winner !== null
  const fallback = [m.first, m.second]
  const name = (i: Player) => board.names[i].trim() || fallback[i]!
  const game = (n: number) => m.game.replace("{n}", String(n))
  const status = finished
    ? m.winner + " · " + name(winner)
    : [game(games.length + 1), changeEnds ? m.ends : deuce ? m.deuce : ""]
        .filter(Boolean)
        .join(" · ")
  const format = m[`best${board.best}`]
  // Keep scores in player order when pasted into a right-to-left paragraph.
  const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(
    m.format + name(0) + name(1)
  )
  const pair = (value: string) => (rtl ? `\u2066${value}\u2069` : value)
  const player = (i: Player) => (rtl ? `\u2068${name(i)}\u2069` : name(i))
  const summary = [
    pair(player(0) + " – " + player(1)),
    m.gamesWon + " · " + pair(won.join("–")),
    ...games.map((g, n) => game(n + 1) + " · " + pair(g.join("–"))),
    ...(finished
      ? [status]
      : [
          status + " · " + pair(points.join("–")),
          m.server + " · " + name(server),
        ]),
  ].join("\n")
  return {
    games,
    points,
    won,
    winner,
    server,
    finished,
    fallback,
    name,
    status,
    summary,
    swapped,
    format,
    game,
  }
}
