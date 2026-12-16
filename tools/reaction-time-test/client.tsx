import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Hand, Pause, Play, RotateCcw, Timer, Zap } from "@workspace/ui/icons"
import type English from "./messages/en.json"

type Phase = keyof typeof icons
const icons = {
  start: Play,
  wait: Hand,
  go: Zap,
  early: RotateCcw,
  paused: Pause,
  result: Timer,
}
const count = 5

export default function ReactionTimeTest({
  language,
  messages: m,
}: {
  language: string
  messages: typeof English
}) {
  const [phase, setPhase] = useState<Phase>("start")
  const [times, setTimes] = useState<number[]>([])
  const cue = useRef(0)
  // A swipe starts with pointerdown too. Score only confirmed clicks,
  // but measure from the original press even if release follows the cue.
  const pending = useRef<number | null>(null)
  function cancelPress() {
    pending.current = null
  }
  const active = phase === "wait" || phase === "go"
  const finished = times.length === count

  useEffect(() => {
    if (phase !== "wait") return
    const timer = window.setTimeout(
      () => setPhase("go"),
      1500 + Math.random() * 3000
    )
    return () => window.clearTimeout(timer)
  }, [phase])

  // Record the committed cue, excluding any time React spent scheduling it.
  useLayoutEffect(() => {
    if (phase === "go") cue.current = performance.now()
  }, [phase])

  useEffect(() => {
    if (!active) return
    function interrupt() {
      cancelPress()
      setPhase("paused")
    }
    window.addEventListener("blur", interrupt)
    document.addEventListener("visibilitychange", interrupt)
    return () => {
      window.removeEventListener("blur", interrupt)
      document.removeEventListener("visibilitychange", interrupt)
    }
  }, [active])

  function press(timestamp: number) {
    cancelPress()
    if (!active) {
      if (finished) setTimes([])
      setPhase("wait")
    } else if (phase === "wait" || timestamp < cue.current) {
      setPhase("early")
    } else {
      setTimes([...times, Math.round(timestamp - cue.current)])
      setPhase("result")
    }
  }

  const Icon = icons[phase]
  const sorted = [...times].sort((a, b) => a - b)
  const summary = { median: sorted[Math.floor(count / 2)], best: sorted[0] }
  const duration = (value: number) =>
    value.toLocaleString(language) + " " + m.unit
  const title = phase === "result" ? duration(times.at(-1)!) : m[phase]
  const action =
    phase === "result"
      ? finished
        ? m.again
        : m.next
      : phase === "early" || phase === "paused"
        ? m.retry
        : null
  const tone =
    phase === "go"
      ? "bg-emerald-400 text-emerald-950"
      : phase === "wait"
        ? "bg-amber-200 text-amber-950 dark:bg-amber-950 dark:text-amber-100"
        : "bg-muted/60 hover:bg-muted"

  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <button
        type="button"
        className={`flex min-h-64 w-full touch-manipulation flex-col items-center justify-center gap-4 rounded-xl border p-5 text-center outline-none select-none focus-visible:ring-3 focus-visible:ring-ring sm:min-h-72 ${tone}`}
        onPointerDown={(event) => {
          if (event.isPrimary && event.button === 0)
            pending.current = event.timeStamp
        }}
        onPointerCancel={cancelPress}
        onKeyDown={(event) => {
          if (event.key !== " " && event.key !== "Enter") return
          event.preventDefault()
          if (!event.repeat) press(event.timeStamp)
        }}
        onClick={(event) => {
          const timestamp =
            event.detail === 0 ? event.timeStamp : pending.current
          if (timestamp !== null) press(timestamp)
        }}
        onBlur={() => {
          cancelPress()
          if (active) setPhase("paused")
        }}
      >
        <Icon aria-hidden="true" className="size-12 sm:size-16" />
        <span
          aria-live="polite"
          className="text-3xl font-semibold tracking-tight tabular-nums sm:text-5xl"
        >
          {title}
        </span>
        {phase === "start" && (
          <span className="text-muted-foreground">{m.instruction}</span>
        )}
        {action && <span className="font-medium">{action}</span>}
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">
          {m.trials}{" "}
          <bdi dir="ltr">
            {times.length} / {count}
          </bdi>
        </span>
        <Button
          type="button"
          variant="ghost"
          className="min-h-10"
          disabled={phase === "start"}
          onClick={() => {
            cancelPress()
            setTimes([])
            setPhase("start")
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </div>
      <ol
        className="grid grid-cols-5 gap-1.5 text-center tabular-nums sm:gap-3"
        aria-label={m.trials}
      >
        {Array.from({ length: count }, (_, i) => (
          <li
            key={i}
            className="grid min-h-16 min-w-0 place-items-center rounded-lg border px-1 py-3 text-sm font-medium sm:text-lg"
          >
            {times[i] === undefined ? (
              "—"
            ) : (
              <span>
                {times[i].toLocaleString(language)}{" "}
                <span className="block text-xs whitespace-nowrap text-muted-foreground sm:inline sm:text-base">
                  {m.unit}
                </span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {finished && (
        <dl
          role="status"
          className="grid grid-cols-2 gap-3 rounded-xl bg-muted p-4 text-center"
        >
          {(["median", "best"] as const).map((key) => (
            <div key={key}>
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd className="text-2xl font-semibold tabular-nums">
                {duration(summary[key]!)}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
