import { useState } from "react"
import { useMatchSession } from "@workspace/ui/lib/use-match-session"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import {
  ArrowLeftRight,
  Maximize2,
  Minimize2,
  Pickleball,
  RotateCcw,
  Undo2,
} from "@workspace/ui/icons"
import {
  initial,
  restore,
  targets,
  other,
  type Player,
  type Match,
} from "./core/match"
import { scoreDisplay } from "./score-display"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PickleballScoreboard({
  messages: m,
}: {
  messages: Messages
}) {
  const { state, set, previous, remember, unavailable } = useMatchSession(
    "tools:pickleball-scoreboard",
    initial,
    restore
  )
  const full = useFullscreenDialog()
  const [editing, setEditing] = useState(false)
  const board = state ?? initial
  const { history, first, swapped, doubles, target } = board
  const {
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
  } = scoreDisplay(board, m)
  const colors = [
    "text-blue-800 dark:text-blue-200",
    "text-orange-900 dark:text-orange-200",
  ]
  const order: [Player, Player] = swapped ? [1, 0] : [0, 1]
  function display(expanded: boolean) {
    return (
      <fieldset
        disabled={!state}
        className={
          expanded ? "flex h-full min-w-0 flex-col gap-2" : "grid min-w-0 gap-3"
        }
        onKeyDownCapture={(e) => {
          if (
            e.repeat &&
            (e.key === "Enter" || e.key === " ") &&
            e.target instanceof HTMLButtonElement
          )
            e.preventDefault()
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          {history ? (
            <span className="text-muted-foreground">{format}</span>
          ) : (
            <>
              <div
                className="flex flex-wrap gap-1"
                role="group"
                aria-label={m.format}
              >
                {[true, false].map((mode) => (
                  <Button
                    key={String(mode)}
                    aria-pressed={mode === doubles}
                    variant={mode === doubles ? "default" : "outline"}
                    className="h-auto min-h-11 max-w-full whitespace-normal"
                    onClick={() => set({ ...board, doubles: mode })}
                  >
                    {mode ? m.doubles : m.singles}
                  </Button>
                ))}
              </div>
              <label className="flex flex-wrap items-center gap-2">
                {m.target}
                <select
                  className="h-11 rounded-md border border-input bg-background px-3"
                  value={target}
                  onChange={(e) =>
                    set({
                      ...board,
                      target: Number(e.target.value) as Match["target"],
                    })
                  }
                >
                  {targets.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </>
          )}
          <strong className="flex flex-wrap items-center gap-2">
            {finished ? m.winner : m.call}
            <bdi
              dir={finished ? "auto" : "ltr"}
              className="text-2xl tabular-nums"
            >
              {winner !== null ? name(winner) : call}
            </bdi>
          </strong>
        </div>
        <div
          className={`grid flex-1 grid-cols-2 gap-2 sm:gap-4 ${expanded ? "portrait:[@media(min-height:44rem)]:grid-cols-1 portrait:[@media(min-height:44rem)]:grid-rows-2" : ""}`}
        >
          {order.map((i) => {
            const value = String(points[i])
            return (
              <div
                key={i}
                className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl border p-2 sm:[@media(min-height:28rem)]:p-4 ${colors[i]} ${i === 0 ? "border-blue-500/30 bg-blue-500/10" : "border-orange-500/40 bg-orange-500/10"}`}
              >
                {expanded ? (
                  <bdi className="text-center text-xl font-semibold sm:text-3xl">
                    {name(i)}
                  </bdi>
                ) : (
                  <Input
                    maxLength={32}
                    onFocus={() => setEditing(true)}
                    onBlur={() => setEditing(false)}
                    dir="auto"
                    aria-label={fallback[i]}
                    autoComplete="off"
                    placeholder={fallback[i]}
                    className="h-11 text-center font-semibold placeholder:text-current md:text-xl"
                    value={names[i]}
                    onChange={(e) => {
                      const updated: Match["names"] = [...board.names]
                      updated[i] = e.target.value.trimStart()
                      set({ ...board, names: updated })
                    }}
                  />
                )}
                <span
                  className={`flex items-center gap-1 text-center text-sm font-semibold ${(winner ?? server) === i ? "" : "invisible"}`}
                >
                  <Pickleball className="size-4 shrink-0" />
                  {finished ? m.winner : m.server + " · " + court}
                </span>
                <button
                  type="button"
                  className={`flex w-full flex-1 touch-manipulation flex-col items-center justify-center gap-2 rounded-xl font-semibold focus-visible:outline-2 focus-visible:outline-current enabled:hover:bg-background/40 enabled:active:bg-background/70 ${expanded ? "[container-type:size] min-h-24" : "[container-type:inline-size] min-h-36 sm:min-h-48"}`}
                  disabled={finished}
                  aria-label={
                    (finished ? m.board : m.rally) +
                    " · " +
                    name(i) +
                    " · " +
                    value
                  }
                  onClick={() => {
                    remember(null)
                    set({ ...board, history: history + i })
                  }}
                >
                  <bdi
                    dir="ltr"
                    className="leading-none tracking-tight tabular-nums"
                    style={{
                      fontSize: `min(${expanded ? "100cqh - 3rem" : "9rem"},${Math.min(76, 120 / value.length)}cqi)`,
                    }}
                  >
                    {value}
                  </bdi>
                  {!finished && (
                    <span
                      className={`max-w-full rounded-xl px-3 py-1 text-sm text-white ${i === 0 ? "bg-blue-700" : "bg-orange-800"}`}
                    >
                      {m.rally}
                    </span>
                  )}
                </button>
              </div>
            )
          })}
        </div>
        <span className="sr-only" role="status">
          {editing ? "" : summary}
        </span>
        <div
          className={`items-stretch justify-center gap-2 ${expanded ? "flex flex-wrap" : "grid grid-cols-2 sm:flex sm:flex-wrap"} [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal`}
        >
          {history ? (
            <Button
              variant="outline"
              onClick={() => set({ ...board, history: history.slice(0, -1) })}
            >
              <Undo2 />
              {m.undo}
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => set({ ...board, first: other(first) })}
            >
              <Pickleball />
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
                set(previous ?? { ...board, history: "" })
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
