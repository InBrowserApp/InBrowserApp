import { useId, useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Play, Square, Volume2, Timer } from "@workspace/ui/icons"
import { colors, play, type Color } from "./core/noise"
import type english from "./messages/en.json"
export type Messages = typeof english
const timers = [0, 1, 5, 15, 30, 60, 90]
const shades = {
  white: "bg-slate-100",
  pink: "bg-rose-300",
  brown: "bg-amber-800",
}
export default function NoiseGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [color, setColor] = useState<Color>("white")
  const [volume, setVolume] = useState(20)
  const [minutes, setMinutes] = useState(0)
  const [state, setState] = useState<
    "idle" | "starting" | "playing" | "finished" | "error"
  >("idle")
  const [left, setLeft] = useState(0)
  const session = useRef<ReturnType<typeof play> | null>(null)
  const audio = useRef<AudioContext | null>(null)
  const active = state === "playing"
  const loading = state === "starting"
  function dispose() {
    const context = audio.current
    audio.current = null
    session.current = null
    void context?.close()
  }
  useEffect(() => {
    function leave() {
      dispose()
      setState("idle")
    }
    window.addEventListener("pagehide", leave)
    return () => {
      window.removeEventListener("pagehide", leave)
      dispose()
    }
  }, [])
  useEffect(() => {
    if (!active || !minutes) return
    const run = session.current!
    const id = window.setInterval(
      () => setLeft(Math.max(0, Math.ceil(run.end - run.context.currentTime))),
      250
    )
    return () => window.clearInterval(id)
  }, [active, minutes])

  async function start() {
    setState("starting")
    let context: AudioContext | undefined
    let timeout: number | undefined
    try {
      context = new AudioContext()
      audio.current = context
      await Promise.race([
        context.resume(),
        new Promise((_, reject) => {
          timeout = window.setTimeout(reject, 5000)
        }),
      ])
      if (audio.current !== context) return
      session.current = play(context, minutes, color, volume, () => {
        if (audio.current !== context) return
        dispose()
        setState("finished")
      })
      setLeft(minutes * 60)
      setState("playing")
    } catch {
      if (context && context !== audio.current) return
      dispose()
      setState("error")
    } finally {
      window.clearTimeout(timeout)
    }
  }
  function stop() {
    session.current!.stop()
    session.current = null
    audio.current = null
    setState("idle")
  }
  const minute = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "minute",
    unitDisplay: "long",
  })
  const digits = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2 })
  return (
    <section className="mx-auto grid w-full max-w-3xl min-w-0 gap-5 rounded-2xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-6">
      <fieldset
        disabled={loading}
        className="grid min-w-0 gap-2 sm:grid-cols-3"
      >
        <legend className="mb-3 font-medium">{m.sound}</legend>
        {colors.map((c) => (
          <label
            key={c}
            htmlFor={id + c}
            className="flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 hover:bg-muted/50 has-checked:border-foreground has-checked:bg-muted/60 sm:flex-col sm:text-center"
          >
            <span
              aria-hidden="true"
              className={
                "size-7 shrink-0 rounded-full border border-black/10 " +
                shades[c]
              }
            />
            <span className="grid min-w-0 flex-1 gap-1">
              <span className="font-medium">{m[c]}</span>
              <span
                id={id + c + "Hint"}
                className="text-sm text-muted-foreground"
              >
                {m[`${c}Hint`]}
              </span>
            </span>
            <input
              type="radio"
              name={id}
              id={id + c}
              aria-label={m[c]}
              aria-describedby={id + c + "Hint"}
              checked={c === color}
              onChange={() => {
                setColor(c)
                session.current?.change(c)
              }}
              className="size-4 shrink-0 accent-primary"
            />
          </label>
        ))}
      </fieldset>
      <div className="grid min-w-0 items-start gap-3 sm:grid-cols-[3fr_2fr] sm:gap-6">
        <label className="grid min-w-0 gap-2">
          <span className="flex items-center gap-2 text-sm font-medium">
            <Volume2 className="size-4" />
            {m.volume}
            <span className="ms-auto tabular-nums">
              {(volume / 100).toLocaleString(lang, { style: "percent" })}
            </span>
          </span>
          <input
            aria-label={m.volume}
            type="range"
            min="0"
            max="100"
            value={volume}
            disabled={loading}
            onChange={(e) => {
              const n = e.target.valueAsNumber
              setVolume(n)
              session.current?.volume(n)
            }}
            className="h-11 w-full min-w-0 cursor-pointer accent-primary"
          />
        </label>
        <label className="grid min-w-0 gap-2">
          <span className="flex items-center gap-2 text-sm font-medium">
            <Timer className="size-4" />
            {m.timer}
          </span>
          <select
            className="h-11 w-full min-w-0 rounded-lg border bg-background px-2 text-base disabled:opacity-70 dark:scheme-dark"
            value={minutes}
            disabled={active || loading}
            onChange={(e) => setMinutes(Number(e.target.value))}
          >
            {timers.map((t) => (
              <option key={t} value={t}>
                {t ? minute.format(t) : m.off}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t pt-4">
        <Button
          className="h-auto min-h-12 min-w-32 whitespace-normal"
          aria-disabled={loading}
          onClick={loading ? undefined : active ? stop : start}
          onKeyDown={(e) => {
            if (e.repeat && e.key === "Enter") e.preventDefault()
          }}
        >
          {active ? <Square /> : <Play />}
          {active ? m.stop : m.start}
        </Button>
        <div
          role="status"
          className="flex-1 basis-60 text-sm text-muted-foreground"
        >
          {active
            ? m.playing + " · " + m[color]
            : state === "finished"
              ? m.finished
              : loading
                ? m.starting
                : m.quiet}
        </div>
        {active && minutes > 0 && (
          <span role="timer" className="text-sm">
            {m.remaining}{" "}
            <bdi dir="ltr" className="font-medium tabular-nums">
              {digits.format(Math.floor(left / 60))}:{digits.format(left % 60)}
            </bdi>
          </span>
        )}
      </div>
      {state === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.error}
        </p>
      )}
    </section>
  )
}
