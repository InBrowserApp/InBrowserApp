import { Fragment, useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import {
  Maximize2,
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  Undo2,
} from "@workspace/ui/icons"
import { drawOrder, formatCall, letters, type Game } from "./core/caller"
import type english from "./messages/en.json"
import "./caller.css"
export type Messages = typeof english
const empty = { order: [] as number[], count: 0 }

export default function BingoCaller({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  const [game, setGame] = useState<Game>(75)
  const [round, setRound] = useState(empty)
  const [backup, setBackup] = useState<typeof empty | null>(null)
  const [seconds, setSeconds] = useState(10)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState(false)
  const full = useFullscreenDialog()
  const { order, count } = round
  const done = count === game
  const calls = order.slice(0, count)
  const perBand = game === 75 ? 15 : 10
  const previous = calls.slice(-5, -1).reverse()
  const current = calls.at(-1)
  const marked = new Set(calls)
  const format = (n: number) => formatCall(n, game)
  const progress = m.progress
    .replace("{n}", count.toLocaleString(lang))
    .replace("{total}", game.toLocaleString(lang))
  useEffect(() => {
    setReady(true)
    const hide = () => setRunning(false)
    function visibility() {
      if (document.hidden) hide()
    }
    document.addEventListener("visibilitychange", visibility)
    window.addEventListener("pagehide", hide)
    return () => {
      document.removeEventListener("visibilitychange", visibility)
      window.removeEventListener("pagehide", hide)
    }
  }, [])
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      if (!document.hidden) setRound({ order, count: count + 1 })
      if (document.hidden || count + 1 === game) setRunning(false)
    }, seconds * 1000)
    return () => clearTimeout(timer)
  }, [running, seconds, order, count, game])

  function start(auto: boolean) {
    try {
      if (!count) setRound({ order: drawOrder(game), count: 1 })
      else if (!auto) setRound({ order, count: count + 1 })
      setBackup(null)
      setRunning(auto)
      setError(false)
    } catch {
      setError(true)
    }
  }
  function reset() {
    setBackup(count ? round : null)
    setRound(backup ?? empty)
    setError(false)
  }
  const history = calls.map((n, index) => (
    <Fragment key={n}>
      {index > 0 && " · "}
      <span className="inline-block whitespace-nowrap">{format(n)}</span>
    </Fragment>
  ))

  function display(expanded: boolean) {
    return (
      <fieldset
        disabled={!ready}
        data-expanded={expanded}
        className="bingo-host grid min-w-0 gap-4 [overflow-wrap:anywhere]"
        onKeyDownCapture={(e) => {
          if (
            e.repeat &&
            (e.key === "Enter" || e.key === " ") &&
            e.target instanceof HTMLButtonElement
          )
            e.preventDefault()
        }}
      >
        <div className="bingo-toolbar flex flex-wrap items-end gap-3 text-sm font-medium [&_label]:grid [&_label]:min-w-0 [&_label]:gap-1.5 [&_select]:h-11 [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-2 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark">
          <label>
            <span>{m.game}</span>
            <select
              value={game}
              disabled={!!count}
              onChange={(e) => {
                setGame(Number(e.target.value) as Game)
                setBackup(null)
                setError(false)
              }}
            >
              <option value={75}>{expanded ? "75" : m.b75}</option>
              <option value={90}>{expanded ? "90" : m.b90}</option>
            </select>
          </label>
          <label>
            <span>{m.interval}</span>
            <select
              value={seconds}
              disabled={running}
              onChange={(e) => setSeconds(Number(e.target.value))}
            >
              {[5, 10, 15, 20, 30].map((n) => (
                <option key={n} value={n}>
                  {m.seconds.replace("{n}", n.toLocaleString(lang))}
                </option>
              ))}
            </select>
          </label>
          <Button
            className="ms-auto h-auto min-h-11 max-w-full whitespace-normal"
            variant="outline"
            onClick={(e) =>
              expanded ? full.close() : full.open(e.currentTarget)
            }
          >
            {expanded ? <Minimize2 /> : <Maximize2 />}
            <span>{expanded ? m.close : m.open}</span>
          </Button>
        </div>
        <div className="bingo-controls grid min-w-0 items-center gap-4 rounded-xl border bg-muted/30 p-4 sm:grid-cols-2">
          <div
            className="grid min-w-0 justify-items-center gap-2 text-center"
            role="status"
            aria-atomic="true"
          >
            <span className="text-sm text-muted-foreground">{m.current}</span>
            <bdi
              dir="ltr"
              className="bingo-call leading-none font-bold tabular-nums"
            >
              {current ? format(current) : "—"}
            </bdi>
            <span className="text-sm font-medium">
              {done ? m.done : progress}
            </span>
          </div>
          <div className="grid min-w-0 gap-3">
            <div className="bingo-actions flex flex-wrap justify-center gap-2 [&_button]:h-auto [&_button]:min-h-12 [&_button]:max-w-full [&_button]:whitespace-normal">
              <Button
                className="text-base"
                disabled={done || running}
                onClick={() => start(false)}
              >
                {m.next}
              </Button>
              <Button
                variant={running ? "default" : "outline"}
                disabled={done}
                onClick={() => (running ? setRunning(false) : start(true))}
              >
                {running ? <Pause /> : <Play />}
                {running ? m.pause : m.auto}
              </Button>
            </div>
            <div className="grid justify-items-center gap-1 text-center">
              <span className="text-sm text-muted-foreground">{m.recent}</span>
              <div className="flex min-h-8 flex-wrap items-center justify-center gap-1 font-medium tabular-nums">
                {count > 1
                  ? previous.map((n) => (
                      <bdi
                        dir="ltr"
                        key={n}
                        className="rounded border bg-background px-2 py-1"
                      >
                        {format(n)}
                      </bdi>
                    ))
                  : "—"}
              </div>
            </div>
          </div>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
        <div
          className="bingo-board"
          data-size={game}
          dir="ltr"
          aria-hidden="true"
        >
          {Array.from({ length: game / perBand }, (_, i) => (
            <div key={i} className="bingo-band">
              {game === 75 && <span className="font-bold">{letters[i]}</span>}
              {Array.from({ length: perBand }, (_, j) => {
                const n = i * perBand + j + 1
                return (
                  <span
                    key={n}
                    data-called={marked.has(n)}
                    data-current={n === current}
                  >
                    {n}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <details className="min-w-0 flex-1 basis-48">
            <summary className="cursor-pointer py-3 text-sm font-medium">
              {m.history}
            </summary>
            <p className="leading-8 tabular-nums" dir="ltr">
              {count ? history : "—"}
            </p>
          </details>
          <Button
            variant="outline"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            disabled={running || (!count && !backup)}
            onClick={reset}
          >
            {backup ? <Undo2 /> : <RotateCcw />}
            {backup ? m.undo : m.newGame}
          </Button>
        </div>
      </fieldset>
    )
  }
  return (
    <div className="min-w-0">
      {display(false)}
      <dialog
        ref={full.dialog}
        onCancel={full.cancel}
        aria-label={m.board}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={full.surface}
          className="size-full overflow-auto bg-background p-3 text-foreground sm:p-5"
        >
          {display(true)}
        </div>
      </dialog>
    </div>
  )
}
