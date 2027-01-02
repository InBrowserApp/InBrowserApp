import { useMatchSession } from "@workspace/ui/lib/use-match-session"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import { Button } from "@workspace/ui/components/ui/button"
import { TeamPanel } from "./team-panel"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ArrowLeftRight,
  Maximize2,
  Minimize2,
  Volleyball,
  RotateCcw,
  Undo2,
} from "@workspace/ui/icons"
import { initial, restore, other, score, type Team } from "./core/match"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function VolleyballScoreboard({
  messages: m,
}: {
  messages: Messages
}) {
  const { state, set, previous, remember, unavailable } = useMatchSession(
    "tools:volleyball-scoreboard",
    initial,
    restore
  )
  const full = useFullscreenDialog()
  const board = state ?? initial
  const { history, best, first } = board
  const match = score(board)
  const { sets, points, won, winner, server, swapped, target, change } = match
  const order: [Team, Team] = swapped ? [1, 0] : [0, 1]
  const finished = winner !== null
  const opening = points[0] + points[1] === 0
  const deciding = target === 15 && opening
  const labels = [m.first, m.second]
  const name = (i: Team) => board.names[i].trim() || labels[i]!
  const setName = (n: number) => m.set.replace("{n}", String(n + 1))
  const format = m[`best${best}`]
  const status = finished
    ? m.winner + " · " + name(winner)
    : setName(sets.length) + " · " + m.target.replace("{n}", String(target))
  const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(
    m.format + name(0) + name(1)
  )
  const pair = (a: string, b: string) =>
    rtl
      ? "\u2066\u2068" + a + "\u2069–\u2068" + b + "\u2069\u2069"
      : a + "–" + b
  const result = (v: [number, number]) =>
    rtl ? "\u2066" + v.join("–") + "\u2069" : v.join("–")
  const colors = [
    "text-blue-800 dark:text-blue-200",
    "text-orange-900 dark:text-orange-200",
  ]
  const live = finished
    ? status
    : status +
      " · " +
      result(points) +
      "\n" +
      (server === null ? m.toss : m.server + " · " + name(server))
  const totals = m.setsWon + " · " + result(won)
  const scores = sets.map((s, n) => setName(n) + " · " + result(s))
  const teams = pair(name(0), name(1))
  const summary = [format, teams, totals, ...scores, live].join("\n")
  function add(i: Team) {
    remember(null)
    if (server === null) set({ ...board, decider: i })
    else set({ ...board, history: history + i })
  }
  function display(expanded: boolean) {
    return (
      <fieldset
        disabled={!state}
        className={
          expanded ? "flex h-full min-w-0 flex-col gap-2" : "grid min-w-0 gap-3"
        }
        onClickCapture={(e) => {
          const button = e.target
          if (e.detail !== 0 || !(button instanceof HTMLButtonElement)) return
          const area = e.currentTarget
          // A winning point disables the score button. Undoing the only point removes Undo.
          requestAnimationFrame(() => {
            if (button.disabled)
              area.querySelector<HTMLButtonElement>("[data-undo]")?.focus()
            else if (!button.isConnected && button.hasAttribute("data-undo"))
              area
                .querySelector<HTMLButtonElement>(
                  `[data-team="${history.at(-1)}"]`
                )
                ?.focus()
          })
        }}
        onKeyDownCapture={(e) => {
          if (
            e.repeat &&
            (e.key === "Enter" || e.key === " ") &&
            e.target instanceof HTMLButtonElement
          )
            e.preventDefault()
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          {history ? (
            <span className="text-sm text-muted-foreground">{format}</span>
          ) : (
            <div
              role="group"
              aria-label={m.format}
              className="flex flex-wrap gap-1"
            >
              {([3, 5] as const).map((n) => (
                <Button
                  key={n}
                  variant={n === best ? "default" : "outline"}
                  aria-pressed={n === best}
                  className="h-auto min-h-11 whitespace-normal"
                  onClick={() => set({ ...board, best: n })}
                >
                  {m[`best${n}`]}
                </Button>
              ))}
            </div>
          )}
          <strong>{status}</strong>
        </div>
        {(server === null || change) && (
          <p className="text-center font-medium">
            {server === null ? m.toss : m.ends}
          </p>
        )}
        <div
          className={`grid flex-1 grid-cols-2 gap-2 sm:gap-4 ${expanded ? "portrait:[@media(min-height:44rem)]:grid-cols-1 portrait:[@media(min-height:44rem)]:grid-rows-2" : ""}`}
        >
          {order.map((i) => (
            <TeamPanel
              key={i}
              i={i}
              board={board}
              set={set}
              add={add}
              expanded={expanded}
              name={name(i)}
              m={m}
              match={match}
            />
          ))}
        </div>
        {sets.length > 0 && (
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
            {sets.map((s, n) => (
              <span key={n}>
                {setName(n)}{" "}
                <span className="inline-flex font-semibold tabular-nums">
                  <span className={colors[order[0]]}>{s[order[0]]}</span>–
                  <span className={colors[order[1]]}>{s[order[1]]}</span>
                </span>
              </span>
            ))}
          </div>
        )}
        <span className="sr-only" role="status">
          {teams}
          {sets.length > 0 && (finished || opening)
            ? "\n" + scores.at(-1) + "\n" + totals
            : ""}
          {"\n"}
          {live}
          {change ? "\n" + m.ends : ""}
        </span>
        <div
          className={`items-stretch justify-center gap-2 ${expanded ? "flex flex-wrap" : "grid grid-cols-2 sm:flex sm:flex-wrap"} [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal`}
        >
          {history && (
            <Button
              data-undo
              variant="outline"
              onClick={() =>
                set({
                  ...board,
                  history: history.slice(0, -1),
                  decider: deciding ? null : board.decider,
                })
              }
            >
              <Undo2 />
              {m.undo}
            </Button>
          )}
          {(!history || deciding) && server !== null && (
            <Button
              variant="outline"
              onClick={() =>
                set(
                  deciding
                    ? { ...board, decider: other(server) }
                    : { ...board, first: other(first) }
                )
              }
            >
              <Volleyball />
              {m.switchServer}
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => set({ ...board, swapped: !board.swapped })}
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          {expanded ? (
            <Button variant="outline" onClick={full.close}>
              <Minimize2 />
              {m.close}
            </Button>
          ) : (
            <>
              <ToolCopyButton
                key={summary}
                value={summary}
                size="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button onClick={(e) => full.open(e.currentTarget)}>
                <Maximize2 />
                {m.open}
              </Button>
            </>
          )}
          {(history || previous) && (
            <Button
              className="col-span-2"
              variant="ghost"
              onClick={() => {
                remember(previous ? null : board)
                set(
                  previous ?? { ...board, swapped, history: "", decider: null }
                )
              }}
            >
              {previous ? <Undo2 /> : <RotateCcw />}
              {previous ? m.restore : m.reset}
            </Button>
          )}
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      {display(false)}
      {unavailable && (
        <p role="alert" className="text-sm text-destructive">
          {m.noStorage}
        </p>
      )}
      <dialog
        ref={full.dialog}
        onCancel={full.cancel}
        aria-label={m.board}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={full.surface}
          className="size-full overflow-auto bg-background p-2 text-foreground sm:[@media(min-height:28rem)]:p-4"
        >
          {display(true)}
        </div>
      </dialog>
    </div>
  )
}
