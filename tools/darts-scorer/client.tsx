import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw, Undo2 } from "@workspace/ui/icons"
import {
  checkout,
  initial,
  outcome,
  restore,
  scoreboard,
  type Leg,
} from "./core/score"
import type english from "./messages/en.json"

export type Messages = typeof english
const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙"
const key = "tools:darts-scorer"

export default function DartsScorer({ messages: m }: { messages: Messages }) {
  const [leg, setLeg] = useState(initial)
  const [previous, setPrevious] = useState<Leg>()
  const [text, setText] = useState("")
  const [unavailable, warn] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    try {
      setLeg(restore(sessionStorage.getItem(key)))
    } catch {
      warn(true)
    }
  }, [])
  const { scores, active, winner, history } = scoreboard(leg)
  const name = (i: number) => m.player.replace("{n}", String(i + 1))
  const label = (i: number) => leg.names[i]!.trim() || name(i)
  const current = winner < 0 ? active : winner
  const status = winner < 0 ? m.turn : m.winner
  const last = history.at(-1)
  const started = !!last
  const numeric = text.replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (d) =>
    String(digits.indexOf(d) % 10)
  )
  const score = /^\d{1,3}$/.test(numeric) ? Number(numeric) : NaN
  const action = outcome(scores[active]!, score)
  const invalid = !!text && action === "invalid"
  function save(next: Leg) {
    setLeg(next)
    try {
      sessionStorage.setItem(key, JSON.stringify(next))
    } catch {
      warn(true)
    }
  }
  function update(next: Leg, backup?: Leg) {
    setPrevious(backup)
    setText("")
    save(next)
  }
  function record(value: number | null) {
    update({ ...leg, turns: [...leg.turns, value] })
    if (action !== "finish" || value === null) input.current?.focus()
  }
  return (
    <section
      data-tool="darts-scorer"
      className="grid min-w-0 gap-4 rounded-xl border bg-card p-3 wrap-anywhere sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-3">
          <div className="flex gap-1" role="group" aria-label={m.start}>
            {([501, 301] as const).map((start) => (
              <Button
                key={start}
                disabled={started}
                className="disabled:aria-pressed:opacity-100"
                variant={leg.start === start ? "default" : "outline"}
                aria-pressed={leg.start === start}
                onClick={() => save({ ...leg, start })}
              >
                {start}
              </Button>
            ))}
          </div>
          <div className="flex gap-1" role="group" aria-label={m.players}>
            {[false, true].map((solo) => (
              <Button
                key={String(solo)}
                disabled={started}
                className="disabled:aria-pressed:opacity-100"
                variant={leg.solo === solo ? "default" : "outline"}
                aria-pressed={leg.solo === solo}
                onClick={() => save({ ...leg, solo })}
              >
                {solo ? m.solo : m.two}
              </Button>
            ))}
          </div>
        </div>
        <Button
          variant="ghost"
          disabled={!started}
          onClick={() => update({ ...leg, turns: [] }, leg)}
        >
          <RotateCcw aria-hidden="true" />
          {m.reset}
        </Button>
      </div>
      <div className={leg.solo ? "grid" : "grid grid-cols-2 gap-2 sm:gap-4"}>
        {scores.map((left, i) => {
          const highlighted = i === current
          const route = checkout.get(left)
          return (
            <div
              key={i}
              className={
                "flex min-w-0 flex-col items-center gap-2 rounded-xl border p-2 text-center sm:p-4 " +
                (highlighted ? "border-primary bg-muted/50" : "")
              }
            >
              <Input
                aria-label={name(i)}
                placeholder={name(i)}
                value={leg.names[i]}
                maxLength={32}
                className="px-0.5 text-center font-medium sm:px-2.5"
                onChange={(e) => {
                  const names: [string, string] = [...leg.names]
                  names[i] = e.target.value
                  save({ ...leg, names })
                }}
              />
              <span className="text-sm font-medium">
                {highlighted ? status : m.remaining}
              </span>
              <strong className="text-5xl tracking-tight tabular-nums sm:text-7xl">
                {left}
              </strong>
              {route && winner < 0 && (
                <span className="text-sm text-muted-foreground">
                  {m.checkout}{" "}
                  <bdi
                    dir="ltr"
                    className="block font-mono text-xs font-semibold text-foreground sm:text-sm"
                  >
                    {route}
                  </bdi>
                </span>
              )}
            </div>
          )
        })}
      </div>
      <div
        role="status"
        className={winner < 0 ? "sr-only" : "text-center text-xl font-bold"}
      >
        {last && winner < 0 && (
          <>
            #{history.length} · <bdi>{label(last.player)}</bdi> ·{" "}
            {last.score ?? m.bust}.{" "}
          </>
        )}
        {status} · <bdi>{label(current)}</bdi>
        {winner < 0 && <> · {scores[current]}</>}
      </div>
      {winner < 0 && (
        <form
          className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]"
          onSubmit={(e) => {
            e.preventDefault()
            if (action === "score") record(score)
            else if (action === "bust") record(null)
          }}
        >
          <label className="grid gap-2 text-sm font-medium">
            {m.total} · {label(active)}
            <Input
              ref={input}
              dir="ltr"
              inputMode="numeric"
              autoComplete="off"
              value={text}
              placeholder="0–180"
              className="h-12 text-center text-xl tabular-nums md:text-xl"
              aria-invalid={invalid}
              onChange={(e) => setText(e.target.value.trim())}
            />
          </label>
          {invalid && (
            <p role="alert" className="col-span-full text-sm text-destructive">
              {m.invalid}
            </p>
          )}
          {action === "finish" && (
            <p role="status" className="col-span-full text-sm font-medium">
              {m.confirm}
            </p>
          )}
          <div className="flex flex-wrap gap-2 sm:col-start-2 sm:row-start-1 sm:min-w-60">
            {action === "finish" ? (
              <Button
                type="button"
                className="min-h-12 flex-1 whitespace-normal"
                onClick={() => record(score)}
              >
                {m.finish}
              </Button>
            ) : (
              <Button
                type="submit"
                className="min-h-12 flex-1 whitespace-normal"
                disabled={action === "invalid"}
              >
                {m.score}
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              className="min-h-12 whitespace-normal"
              onClick={() => record(null)}
            >
              {m.bust}
            </Button>
          </div>
        </form>
      )}
      {(started || previous) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">{m.recent}</h2>
          <Button
            variant="outline"
            onClick={() =>
              update(previous ?? { ...leg, turns: leg.turns.slice(0, -1) })
            }
          >
            <Undo2 aria-hidden="true" />
            {previous ? m.restore : m.undo}
          </Button>
        </div>
      )}
      {started && (
        <ol className="divide-y">
          {history
            .slice(-6)
            .reverse()
            .map(({ player, score, left }, i) => (
              <li
                key={history.length - i}
                className="flex items-center gap-3 py-2 text-sm tabular-nums"
              >
                <span className="text-muted-foreground">
                  #{history.length - i}
                </span>
                <bdi className="min-w-0 flex-1">{label(player)}</bdi>
                <span dir="ltr" className="flex items-center gap-2">
                  <bdi>{score ?? m.bust}</bdi>
                  <strong>→ {left}</strong>
                </span>
              </li>
            ))}
        </ol>
      )}
      {unavailable && (
        <p role="alert" className="col-span-full text-sm text-destructive">
          {m.storage}
        </p>
      )}
    </section>
  )
}
