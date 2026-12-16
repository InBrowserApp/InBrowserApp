import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Hand, RotateCcw, Zap } from "@workspace/ui/icons"
import { advance, durations, ready, total } from "./core/test-run"
import type english from "./messages/en.json"

export default function ClickSpeedTest({
  language,
  messages: m,
}: {
  language: string
  messages: typeof english
}) {
  const hintId = useId()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const target = useRef<HTMLButtonElement>(null)
  const [run, setRun] = useState(() => ready(5))
  const { phase, duration, best, counts, left } = run
  const active = phase === "active"
  const done = phase === "done"
  const stopped = done || phase === "interrupted"
  const count = total(counts)
  const number = useMemo(
    () => new Intl.NumberFormat(language, { maximumFractionDigits: 2 }),
    [language]
  )
  const seconds = (n: number) => number.format(n) + " " + m.unit
  const score = done ? number.format(count / duration) + " CPS" : ""
  function send(action: Parameters<typeof advance>[2]) {
    const now = performance.now()
    setRun((previous) => advance(previous, now, action))
  }
  useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => send("tick"), 50)
    const interrupt = () => send("interrupt")
    window.addEventListener("blur", interrupt)
    document.addEventListener("visibilitychange", interrupt)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("blur", interrupt)
      document.removeEventListener("visibilitychange", interrupt)
    }
  }, [active])
  const peak = Math.max(...counts)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">{m.duration}</span>
        <div
          className="flex max-w-full gap-1 rounded-xl bg-muted p-1"
          role="group"
          aria-label={m.duration}
        >
          {durations.map((d) => (
            <Button
              key={d}
              className="min-h-10 min-w-0 px-2 sm:px-5"
              variant={duration === d ? "default" : "ghost"}
              disabled={!mounted || active}
              aria-pressed={duration === d}
              onClick={() => {
                if (d !== duration) setRun(ready(d, best))
              }}
            >
              {seconds(d)}
            </Button>
          ))}
        </div>
      </div>
      <button
        ref={target}
        type="button"
        disabled={!mounted}
        aria-disabled={!mounted || stopped}
        aria-describedby={active || done ? undefined : hintId}
        aria-label={m[phase]}
        className={
          "relative flex min-h-64 w-full touch-manipulation flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border p-5 text-center outline-none select-none focus-visible:ring-3 focus-visible:ring-ring sm:min-h-72 " +
          (active
            ? "bg-sky-100 text-sky-950 dark:bg-sky-950 dark:text-sky-100"
            : stopped
              ? "cursor-default bg-muted/40"
              : "bg-muted/60 hover:bg-muted")
        }
        onClick={(e) => {
          if (e.button === 0) send("click")
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return
          e.preventDefault()
          if (!e.repeat) send("click")
        }}
      >
        {phase === "start" && <Hand className="size-12" aria-hidden="true" />}
        {done && <Zap className="size-10" aria-hidden="true" />}
        <span className="text-2xl font-semibold tracking-tight sm:text-4xl">
          {m[phase]}
        </span>
        {active || done ? (
          <bdi
            dir="ltr"
            className="text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl"
          >
            {done ? score : number.format(count)}
          </bdi>
        ) : (
          <span id={hintId} className="text-muted-foreground">
            {stopped ? m.lost : m.hint}
          </span>
        )}
        {active && (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2 bg-sky-500"
            style={{ width: (100 * left) / duration + "%" }}
          />
        )}
      </button>
      <div role="status" className="sr-only">
        {done
          ? m.done + " " + score
          : stopped
            ? m.interrupted + " " + m.lost
            : m[phase]}
      </div>
      <dl className="grid grid-cols-3 gap-2 rounded-xl border p-3 text-center">
        {(
          [
            ["remaining", phase === "interrupted" ? "—" : seconds(left)],
            ["count", number.format(count)],
            [
              "best",
              best[duration] === undefined
                ? "—"
                : number.format(best[duration]),
            ],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="row-span-2 grid grid-rows-subgrid gap-1">
            <dt className="text-sm text-muted-foreground">{m[k]}</dt>
            <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
              {v}
            </dd>
          </div>
        ))}
      </dl>
      {stopped && (
        <Button
          className="h-auto min-h-11 justify-self-center whitespace-normal"
          onClick={() => {
            setRun(ready(duration, best))
            target.current?.focus()
          }}
        >
          <RotateCcw />
          {m.retry}
        </Button>
      )}
      {done && duration > 1 && (
        <div className="grid gap-3 rounded-xl border p-4">
          <span className="font-medium">{m.pace}</span>
          <ol
            aria-label={m.pace}
            className={
              "grid grid-cols-5 gap-2 tabular-nums " +
              (duration > 5 ? "sm:grid-cols-10" : "")
            }
          >
            {counts.map((value, index) => (
              <li
                key={index}
                className="grid justify-items-center gap-1 text-sm"
              >
                <span className="font-medium">{number.format(value)}</span>
                <div
                  aria-hidden="true"
                  className="flex h-14 w-full max-w-12 items-end rounded-sm bg-muted"
                >
                  <span
                    className="w-full rounded-sm bg-sky-500"
                    style={{ height: (100 * value) / peak + "%" }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  <span className="sr-only">{m.second} </span>
                  {number.format(index + 1)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
