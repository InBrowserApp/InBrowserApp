import { Input } from "@workspace/ui/components/ui/input"
import { Volleyball, Trophy, Plus } from "@workspace/ui/icons"
import type { Messages } from "./client"
import type { score, Match, Team } from "./core/match"
export function TeamPanel({
  i,
  board,
  set,
  add,
  expanded,
  name,
  m,
  match,
}: {
  i: Team
  board: Match
  set: (value: Match) => void
  add: (team: Team) => void
  expanded: boolean
  name: string
  m: Messages
  match: ReturnType<typeof score>
}) {
  const { points, won, server, winner } = match
  const finished = winner !== null
  const label = i === 0 ? m.first : m.second
  const value = String(finished ? won[i] : points[i])
  const action = finished ? m.setsWon : server === null ? m.serveFirst : m.point
  return (
    <div
      className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl border p-2 sm:[@media(min-height:28rem)]:p-4 ${i === 0 ? "border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-200" : "border-orange-500/40 bg-orange-500/10 text-orange-900 dark:text-orange-200"}`}
    >
      {expanded ? (
        <bdi className="text-center text-xl font-semibold sm:text-3xl">
          {name}
        </bdi>
      ) : (
        <Input
          dir="auto"
          maxLength={32}
          autoComplete="off"
          aria-label={label}
          placeholder={label}
          className="h-11 text-center font-semibold placeholder:text-current md:text-xl"
          value={board.names[i]}
          onChange={(e) => {
            const names: Match["names"] = [...board.names]
            const value = e.target.value
              .trimStart()
              .replace(/[\p{Bidi_Control}\u200b\u2800]/gu, "")
            names[i] = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(
              value
            )
              ? value
              : ""
            set({ ...board, names })
          }}
        />
      )}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-medium">
        {!finished && (
          <span>
            {m.setsWon} · {won[i]}
          </span>
        )}
        {server !== null && (
          <span
            className={`inline-flex items-center gap-1 font-bold ${(winner ?? server) === i ? "" : "invisible"}`}
          >
            {finished ? (
              <Trophy className="size-4 shrink-0" />
            ) : (
              <Volleyball className="size-4 shrink-0" />
            )}
            {finished ? m.winner : m.server}
          </span>
        )}
      </div>
      <button
        type="button"
        data-team={i}
        disabled={finished}
        className={`flex w-full flex-1 touch-manipulation flex-col items-center justify-center gap-2 rounded-xl font-semibold focus-visible:outline-2 focus-visible:outline-current enabled:hover:bg-background/40 enabled:active:bg-background/70 ${expanded ? "[container-type:size] min-h-28" : "[container-type:inline-size] min-h-36 sm:min-h-48"}`}
        aria-label={action + " · " + name + " · " + value}
        onClick={() => add(i)}
      >
        <bdi
          dir="ltr"
          className="leading-none tracking-tight tabular-nums"
          style={{
            fontSize: `min(${expanded ? "100cqh - 4rem" : "9rem"},${Math.min(76, 120 / value.length)}cqi)`,
          }}
        >
          {value}
        </bdi>
        <span
          className={`inline-flex max-w-full items-center justify-center gap-1 rounded-xl px-2 py-1 text-sm text-white ${i === 0 ? "bg-blue-700" : "bg-orange-800"}`}
        >
          {!finished &&
            (server === null ? (
              <Volleyball className="size-4 shrink-0" />
            ) : (
              <Plus className="size-4 shrink-0" />
            ))}
          {action}
        </span>
      </button>
    </div>
  )
}
