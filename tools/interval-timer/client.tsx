import { useEffect, useEffectEvent, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Pause, Play, RotateCcw } from "@workspace/ui/icons"
import {
  fields,
  format,
  initial,
  limits,
  position,
  read,
  schedule,
} from "./core/timer"
import { useCues } from "./use-cues"
import type english from "./messages/en.json"
export type Messages = typeof english
const colors = {
  prep: "bg-amber-500",
  work: "bg-emerald-500",
  rest: "bg-sky-500",
  done: "bg-primary",
}
export default function IntervalTimer({ messages: m }: { messages: Messages }) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(initial)
  const [sound, setSound] = useState(true)
  const { prepare, cue, blocked } = useCues()
  const [start, setStart] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState<number | null>(null)
  const plan = schedule(input)
  const current = plan && position(plan, elapsed ?? 0)
  const running = start !== null
  const done = current?.phase === "done"
  const paused = !running && !done && elapsed !== null
  const clock = current ? format(current.left) : "––:––"
  const title = running && current ? clock + " · " + m[current.phase] : ""
  useEffect(() => {
    if (!title) return
    const original = document.title
    document.title = title + " · " + original
    return () => {
      document.title = original
    }
  }, [title])
  const phase = elapsed === null ? null : current?.phase
  const signal = useEffectEvent(() => {
    if (sound && phase && phase !== "prep") cue(phase)
  })
  useEffect(() => {
    signal()
  }, [phase, current?.round])
  const total = plan?.total
  useEffect(() => {
    if (start === null || !total) return
    const tick = () => {
      const ms = Math.max(0, Date.now() - start)
      setElapsed(Math.floor(ms / 1000) * 1000)
      if (ms >= total) setStart(null)
    }
    const timer = window.setInterval(tick, 100)
    document.addEventListener("visibilitychange", tick)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [start, total])
  function reset() {
    setStart(null)
    setElapsed(null)
  }
  function toggle() {
    if (start !== null) {
      setElapsed(Math.max(0, Date.now() - start))
      setStart(null)
      return
    }
    if (sound) void prepare()
    const offset = paused ? elapsed : 0
    setElapsed(offset)
    setStart(Date.now() - offset)
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-center gap-5 rounded-xl border bg-card p-4 text-center sm:p-6">
        <div role="status" className="grid gap-1">
          <div className="flex items-center justify-center gap-2 text-2xl font-semibold">
            {current && (
              <span
                className={
                  "size-3 shrink-0 rounded-full " + colors[current.phase]
                }
              />
            )}
            {current ? m[current.phase] : m.settings}
          </div>
          <p className="text-sm text-muted-foreground">
            {m.round}{" "}
            <bdi dir="ltr">
              {current && plan ? current.round + " / " + plan.rounds : "—"}
            </bdi>
          </p>
        </div>
        <div
          role="timer"
          aria-label={current ? m[current.phase] : m.settings}
          dir="ltr"
          className="text-[clamp(3.5rem,16vw,6rem)] leading-none font-semibold tracking-tight tabular-nums"
        >
          {clock}
        </div>
        <div className="grid gap-2">
          <div
            className="h-2 overflow-hidden rounded-full bg-muted"
            aria-hidden="true"
          >
            <div
              className={
                "h-full rounded-full " + (current ? colors[current.phase] : "")
              }
              style={{
                width:
                  (plan
                    ? Math.min(100, (100 * (elapsed ?? 0)) / plan.total)
                    : 0) + "%",
              }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {elapsed === null ? m.total : m.remaining}{" "}
            <bdi dir="ltr" className="font-medium text-foreground tabular-nums">
              {plan ? format(Math.max(0, plan.total - (elapsed ?? 0))) : "—"}
            </bdi>
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            size="lg"
            disabled={!ready || !plan}
            onClick={toggle}
            className="h-auto min-h-12 min-w-28 whitespace-normal"
          >
            {running ? <Pause /> : <Play />}
            {running ? m.pause : paused ? m.resume : done ? m.again : m.start}
          </Button>
          <Button
            size="lg"
            variant="outline"
            disabled={elapsed === null}
            onClick={reset}
            className="h-auto min-h-12 whitespace-normal"
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset
          className="grid min-w-0 gap-3"
          disabled={!ready || running || paused}
        >
          <legend className="mb-4 font-semibold">{m.settings}</legend>
          {fields.map((key) => {
            const error = read(input[key], key) === null
            const [min, max] = limits[key]
            return (
              <div key={key} className="grid gap-1">
                <div className="flex items-center justify-between gap-2">
                  <Label className="leading-snug" htmlFor={id + key}>
                    {m[key]}
                  </Label>
                  <Input
                    id={id + key}
                    dir="ltr"
                    autoComplete="off"
                    inputMode="numeric"
                    className="h-11 w-24 shrink-0 text-center tabular-nums md:text-base"
                    value={input[key]}
                    aria-invalid={error}
                    aria-describedby={error ? id + key + "error" : undefined}
                    onChange={(e) => {
                      setElapsed(null)
                      setInput({ ...input, [key]: e.target.value })
                    }}
                  />
                </div>
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-destructive"
                    id={id + key + "error"}
                  >
                    {m.range
                      .replace("{min}", String(min))
                      .replace("{max}", String(max))}
                  </p>
                )}
              </div>
            )
          })}
        </fieldset>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <Label className="min-h-10 cursor-pointer border-t pt-3 leading-snug">
          <Checkbox
            disabled={!ready}
            checked={sound}
            onCheckedChange={(value) => {
              if (value) void prepare()
              setSound(value === true)
            }}
          />
          {m.sound}
        </Label>
        {sound && blocked && (
          <p role="alert" className="text-sm text-muted-foreground">
            {m.blocked}
          </p>
        )}
      </div>
    </div>
  )
}
