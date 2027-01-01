import { score, type Match, type Player } from "./core/match"
import type english from "./messages/en.json"

export function scoreDisplay(board: Match, m: typeof english) {
  const { points, server, right, winner, call } = score(board)
  const finished = winner !== null
  const fallback = board.doubles ? [m.teamA, m.teamB] : [m.first, m.second]
  const names = board.names.map((s) =>
    /[^\s\u2800\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(s) ? s : ""
  )
  const name = (i: Player) => names[i]!.trim() || fallback[i]!
  const format =
    (board.doubles ? m.doubles : m.singles) +
    " · " +
    m.target +
    " " +
    board.target
  const court = right ? m.right : m.left
  const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(
    m.format + name(0) + name(1)
  )
  const pair = (s: string) => (rtl ? "\u2066" + s + "\u2069" : s)
  const player = (i: Player) => (rtl ? "\u2068" + name(i) + "\u2069" : name(i))
  const summary = [
    format,
    pair(player(0) + " – " + player(1)) + " · " + pair(points.join("–")),
    finished
      ? m.winner + " · " + player(winner)
      : m.server +
        " · " +
        player(server) +
        " · " +
        court +
        "\n" +
        m.call +
        " · " +
        pair(call),
  ].join("\n")
  return {
    points,
    server,
    winner,
    finished,
    name,
    names,
    fallback,
    summary,
    format,
    court,
    call,
  }
}
