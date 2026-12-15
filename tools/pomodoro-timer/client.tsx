import { useEffect, useEffectEvent, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Pause, Play, RotateCcw } from "@workspace/ui/icons"
import {
  duration,
  catchUp,
  formatTime,
  initial,
  pause,
  phases,
  selectPhase,
  start,
  type Timer,
} from "./core/timer"
import { restore, save } from "./storage"
import { useChime } from "./use-chime"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PomodoroTimer({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const [session, setSession] = useState<Timer | null>(null)
  const [now, setNow] = useState(0)
  const timer = session ?? initial
  const { phase, minutes, completed, endsAt, pausedMs, finished, sound } = timer
  const running = endsAt > 0
  const { prepare, unavailable, ring } = useChime(sound, running)
  const locked = running || pausedMs > 0
  const valid = phases.every((key) => duration(minutes[key]))
  const full = duration(minutes[phase])
  const remaining = running ? Math.max(0, endsAt - now) : pausedMs || full
  const time = full ? formatTime(remaining) : "–:––"
  const notice = finished ? (phase === "focus" ? m.breakDone : m.focusDone) : ""

  const cached = useRef(false)
  const lastSession = useRef<Timer | null>(null)
  useEffect(() => {
    // Another language page can pause, reset or finish this tab's timer
    // while the browser keeps this page in its back-forward cache.
    function load() {
      const current = Date.now()
      const saved = restore()
      cached.current = false
      lastSession.current = saved
      setSession((previous) => catchUp(saved ?? previous ?? initial, current))
      setNow(current)
    }
    function hide() {
      cached.current = true
    }
    function show(event: PageTransitionEvent) {
      if (event.persisted) load()
    }
    load()
    window.addEventListener("pagehide", hide)
    window.addEventListener("pageshow", show)
    return () => {
      window.removeEventListener("pagehide", hide)
      window.removeEventListener("pageshow", show)
    }
  }, [])

  const chime = useEffectEvent(ring)
  useEffect(() => {
    if (!session || !valid) return
    if (session.finished && !lastSession.current?.finished) chime()
    lastSession.current = session
    save(session)
  }, [session, valid])

  useEffect(() => {
    if (!running) return
    function tick() {
      if (cached.current) return
      const current = Date.now()
      setSession((previous) => previous && catchUp(previous, current))
      setNow(current)
    }
    const interval = window.setInterval(tick, 250)
    document.addEventListener("visibilitychange", tick)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [running])

  const title = locked ? time + " · " + m[phase] : notice
  useEffect(() => {
    if (!title) return
    const original = document.title
    document.title = title + " · " + original
    return () => {
      document.title = original
    }
  }, [title])

  function toggle() {
    const current = Date.now()
    if (running) {
      setSession(pause(timer, current))
      return
    }
    if (sound) void prepare()
    setNow(current)
    setSession(start(timer, current, full))
  }

  return (
    <div className="grid gap-4 [overflow-wrap:anywhere] md:grid-cols-[3fr_2fr]">
      <div className="grid min-w-0 content-center gap-5 rounded-xl border bg-muted/40 p-3 text-center sm:p-6">
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1">
          {phases.map((key) => (
            <Button
              key={key}
              type="button"
              variant={phase === key ? "default" : "ghost"}
              aria-pressed={phase === key}
              disabled={!session || locked}
              onClick={() => setSession(selectPhase(timer, key))}
              className="h-auto min-h-11 px-1 py-2 text-balance whitespace-normal disabled:opacity-100 sm:px-3"
            >
              {m[key]}
            </Button>
          ))}
        </div>
        <div className="grid justify-items-center gap-2">
          <div
            role="timer"
            aria-label={m[phase]}
            dir="ltr"
            className="text-[clamp(3.5rem,14vw,6rem)] leading-none font-semibold tracking-tight tabular-nums"
          >
            {time}
          </div>
          <div role="status" className="grid justify-items-center gap-1">
            {notice && <p className="font-semibold">{notice}</p>}
            <p className="text-sm text-muted-foreground">
              {m.completed}{" "}
              <bdi
                dir="ltr"
                className="font-medium text-foreground tabular-nums"
              >
                {completed} / 4
              </bdi>
            </p>
            <div className="mt-1 flex gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => (
                <span
                  key={n}
                  className={
                    "h-1.5 w-7 rounded-full " +
                    (n <= completed ? "bg-primary" : "bg-border")
                  }
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            size="lg"
            disabled={!session || !valid}
            onClick={toggle}
            className="h-auto min-h-11 min-w-24 px-2 py-2 text-sm whitespace-normal sm:px-4 sm:text-base"
          >
            {running ? <Pause /> : <Play />}
            {running ? m.pause : pausedMs ? m.resume : m.start}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={!locked}
            onClick={() => setSession(selectPhase(timer, phase))}
            className="h-auto min-h-11 px-2 py-2 text-sm whitespace-normal sm:px-4 sm:text-base"
          >
            <RotateCcw /> {m.reset}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 content-center gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <fieldset disabled={!session || locked} className="grid min-w-0 gap-3">
          <legend className="mb-4 text-base font-semibold">
            {m.durations}
          </legend>
          {phases.map((key) => {
            const error = !duration(minutes[key])
            return (
              <div key={key} className="grid gap-1">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor={id + key} className="leading-snug">
                    {m[key]}
                  </Label>
                  <Input
                    id={id + key}
                    inputMode="numeric"
                    autoComplete="off"
                    dir="ltr"
                    className="h-11 w-20 shrink-0 text-center tabular-nums"
                    value={minutes[key]}
                    aria-invalid={error || undefined}
                    aria-describedby={error ? id + key + "Error" : undefined}
                    onChange={(event) =>
                      setSession({
                        ...timer,
                        minutes: {
                          ...minutes,
                          [key]: event.currentTarget.value,
                        },
                      })
                    }
                  />
                </div>
                {error && (
                  <p
                    className="text-sm text-destructive"
                    id={id + key + "Error"}
                  >
                    {m.durationError}
                  </p>
                )}
              </div>
            )
          })}
        </fieldset>
        {locked && <p className="text-sm text-muted-foreground">{m.locked}</p>}
        <div className="border-t pt-3">
          <Label className="min-h-8 cursor-pointer leading-snug">
            <Checkbox
              disabled={!session}
              checked={sound}
              onCheckedChange={(value) => {
                if (value) void prepare()
                setSession({ ...timer, sound: value === true })
              }}
            />
            {m.sound}
          </Label>
          {sound && unavailable && (
            <p className="mt-1 text-sm text-muted-foreground">{m.silent}</p>
          )}
        </div>
      </div>
    </div>
  )
}
