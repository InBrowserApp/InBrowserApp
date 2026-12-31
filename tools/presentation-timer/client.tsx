import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "@workspace/ui/icons"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import { settings, display, initial, type Field } from "./core/clock"
import type english from "./messages/en.json"
export type Messages = typeof english

const tones = {
  remaining: "text-emerald-300",
  wrap: "text-amber-300",
  over: "text-red-400",
}
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function PresentationTimer({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const full = useFullscreenDialog()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(initial)
  const { total, warning, errors, valid } = settings(input)
  const [start, setStart] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState<number | null>(null)
  const running = start !== null
  const active = elapsed !== null
  useEffect(() => {
    if (start === null) return
    const tick = () =>
      setElapsed(Math.floor((performance.now() - start) / 1000) * 1000)
    const timer = window.setInterval(tick, 100)
    document.addEventListener("visibilitychange", tick)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [start])
  function toggle() {
    const now = performance.now()
    if (start !== null) {
      setElapsed(now - start)
      setStart(null)
    } else {
      setStart(now - (elapsed ?? 0))
      setElapsed(elapsed ?? 0)
    }
  }
  const current =
    errors.minutes || errors.seconds
      ? null
      : display(total, errors.warning ? 0 : warning, elapsed ?? 0)
  const clock = current?.clock ?? "––:––"
  const phase = current?.phase ?? "remaining"
  function board(expanded: boolean) {
    return (
      <div
        className={
          expanded
            ? "flex min-h-full flex-col justify-center gap-5 bg-zinc-950 px-3 py-4 text-white"
            : "grid min-w-0 grid-cols-1 gap-4"
        }
      >
        <div
          className={
            "@container grid min-w-0 grid-cols-1 content-center gap-4 bg-zinc-950 text-center " +
            tones[phase] +
            (expanded ? "" : " rounded-xl border px-3 py-6 sm:px-5")
          }
        >
          <div
            role="status"
            className={
              expanded
                ? "text-[clamp(1.25rem,6vmin,5rem)] font-semibold"
                : "text-xl font-semibold"
            }
          >
            {active && !running && m.paused + " · "}
            {m[phase]}
          </div>
          <div
            role="timer"
            dir="ltr"
            aria-label={m[phase]}
            className="grid h-[min(29cqw,42dvh)] place-items-center font-mono leading-none font-semibold tracking-tight tabular-nums"
            style={{ fontSize: "min(" + 145 / clock.length + "cqw, 42dvh)" }}
          >
            {clock}
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-white/20"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-current"
              style={{ width: 100 * (current?.fraction ?? 0) + "%" }}
            />
          </div>
        </div>
        <div
          className={
            "flex flex-wrap items-center justify-center gap-2 " +
            (expanded ? "dark" : "")
          }
        >
          <Button
            className={action}
            disabled={!ready || !valid}
            onClick={toggle}
          >
            {running ? <Pause /> : <Play />}
            {running ? m.pause : active ? m.resume : m.start}
          </Button>
          <Button
            variant="outline"
            className={action}
            disabled={!active}
            onClick={() => {
              setStart(null)
              setElapsed(null)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
          {expanded ? (
            <Button
              variant="outline"
              className={action}
              aria-label={m.exit}
              onClick={full.close}
            >
              <Minimize2 />
            </Button>
          ) : (
            <Button
              variant="outline"
              className={action}
              disabled={!ready || !valid}
              onClick={(e) => full.open(e.currentTarget)}
            >
              <Maximize2 />
              {m.fullscreen}
            </Button>
          )}
        </div>
      </div>
    )
  }
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <Input
          id={id + key}
          inputMode="numeric"
          className="h-11 md:text-base"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "Error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 wrap-anywhere lg:grid-cols-[3fr_2fr]">
      {board(false)}
      <fieldset
        disabled={active || !ready}
        className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid grid-cols-4 gap-1 sm:gap-2">
          {[5, 10, 15, 20].map((n) => (
            <Button
              key={n}
              className={action + " px-0.5"}
              variant="outline"
              onClick={() =>
                setInput({ ...input, minutes: String(n), seconds: "0" })
              }
            >
              {m.preset.replace("{n}", n.toLocaleString(lang))}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("minutes")}
          {field("seconds")}
        </div>
        {field("warning")}
        {!errors.warning && (
          <p className="text-sm text-muted-foreground">
            {active ? m.edit : m.hint}
          </p>
        )}
      </fieldset>
      <dialog
        ref={full.dialog}
        onCancel={full.cancel}
        aria-label={m.fullscreen}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-zinc-950 p-0 text-white"
      >
        <div ref={full.surface} className="size-full overflow-auto bg-zinc-950">
          {board(true)}
        </div>
      </dialog>
    </div>
  )
}
