import { useEffect, useEffectEvent, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { CalendarClock, Volume2 } from "@workspace/ui/icons"
import { format, minuteMs, nextAlarm, remaining } from "./core/alarm"
import { useTone } from "./use-tone"
import type english from "./messages/en.json"
export type Messages = typeof english

const options = Array.from({ length: 60 }, (_, i) => (
  <option key={i} value={i}>
    {format(i)}
  </option>
))

export default function OnlineAlarmClock({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [now, setNow] = useState<number | null>(null)
  const [hour, setHour] = useState(7)
  const [minute, setMinute] = useState(0)
  const [label, setLabel] = useState("")
  const [alarm, setAlarm] = useState<{ at: number; ringing: boolean } | null>(
    null
  )
  const { play, silence, blocked } = useTone()
  const refresh = useEffectEvent(() => {
    const time = Date.now()
    setNow(time)
    if (alarm && !alarm.ringing && time >= alarm.at) {
      setAlarm({ ...alarm, ringing: true })
      play(60)
    }
  })
  useEffect(() => {
    const tick = () => refresh()
    const initial = new Date(Date.now() + 10 * minuteMs)
    setHour(initial.getHours())
    setMinute(initial.getMinutes())
    tick()
    const timer = window.setInterval(tick, 500)
    document.addEventListener("visibilitychange", tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [])
  const ringing = alarm?.ringing
  useEffect(() => {
    if (!ringing) return
    const title = document.title
    document.title = m.ring + " · " + title
    return () => {
      document.title = title
    }
  }, [ringing, m.ring])
  function arm(snooze: boolean) {
    const start = Date.now()
    play(0)
    setNow(start)
    setAlarm({
      at: snooze ? start + 5 * minuteMs : nextAlarm(start, hour, minute),
      ringing: false,
    })
  }
  const current = now === null ? null : new Date(now)
  const minuteStart =
    now === null ? null : Math.floor(now / minuteMs) * minuteMs
  const targetText = useMemo(() => {
    if (minuteStart === null) return "—"
    const target = alarm?.at ?? nextAlarm(minuteStart, hour, minute)
    return new Date(target).toLocaleString(lang, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
      timeZoneName: "short",
    })
  }, [minuteStart, hour, minute, alarm, lang])
  function select(key: "hour" | "minute") {
    const hours = key === "hour"
    return (
      <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
        {m[key]}
        <select
          dir="ltr"
          className="h-12 min-w-0 rounded-lg border border-input bg-background px-3 text-xl tabular-nums dark:scheme-dark"
          value={hours ? hour : minute}
          onChange={(e) =>
            (hours ? setHour : setMinute)(Number(e.target.value))
          }
        >
          {hours ? options.slice(0, 24) : options}
        </select>
      </label>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className="[container-type:inline-size] grid min-w-0 content-center gap-5 rounded-xl border bg-card p-5 text-center sm:p-6">
          <div className="grid gap-2">
            <p className="text-sm text-muted-foreground">{m.now}</p>
            <time
              dir="ltr"
              className="text-[19cqw] leading-none font-semibold tracking-tight tabular-nums"
            >
              {current
                ? format(
                    current.getHours(),
                    current.getMinutes(),
                    current.getSeconds()
                  )
                : "––:––:––"}
            </time>
          </div>
          <div role="status" className="grid gap-1 border-t pt-4">
            <p className="text-sm text-muted-foreground">
              {alarm === null ? m.next : m.active}
            </p>
            <bdi className="font-medium">{targetText}</bdi>
          </div>
        </div>
        {alarm === null ? (
          <fieldset
            disabled={!current}
            className="grid min-w-0 gap-4 rounded-xl border bg-card p-5 sm:p-6"
          >
            <div className="grid grid-cols-2 gap-3">
              {select("hour")}
              {select("minute")}
            </div>
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.label}
              <Input
                dir="auto"
                className="h-11 font-normal md:text-base"
                placeholder={m.placeholder}
                value={label}
                maxLength={80}
                onChange={(e) => setLabel(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <Button
                className="h-auto min-h-11 min-w-0 flex-1 whitespace-normal"
                variant="outline"
                onClick={() => play(0.7)}
              >
                <Volume2 />
                {m.test}
              </Button>
              <Button
                className="h-auto min-h-11 min-w-0 flex-1 whitespace-normal"
                onClick={() => arm(false)}
              >
                <CalendarClock />
                {m.set}
              </Button>
            </div>
          </fieldset>
        ) : (
          <section className="[container-type:inline-size] grid min-w-0 content-center gap-4 rounded-xl border bg-card p-5 text-center sm:p-6">
            {ringing ? (
              <div role="alert" className="text-2xl font-semibold">
                {m.ring} <bdi>{label}</bdi>
              </div>
            ) : (
              <>
                {label && <bdi className="text-lg font-medium">{label}</bdi>}
                <div className="grid gap-1">
                  <p className="text-sm text-muted-foreground">{m.left}</p>
                  <div
                    dir="ltr"
                    role="timer"
                    aria-label={m.left}
                    className="text-[16cqw] leading-none font-semibold tabular-nums"
                  >
                    {remaining(alarm.at - now!)}
                  </div>
                </div>
              </>
            )}
            {ringing && (
              <Button
                className="h-auto min-h-11 whitespace-normal"
                onClick={() => arm(true)}
              >
                {m.snooze}
              </Button>
            )}
            <Button
              className="h-auto min-h-11 whitespace-normal"
              variant="outline"
              onClick={() => {
                silence()
                setAlarm(null)
              }}
            >
              {ringing ? m.stop : m.cancel}
            </Button>
          </section>
        )}
      </div>
      {blocked && (
        <p role="alert" className="text-sm text-destructive">
          {m.blocked}
        </p>
      )}
      <p className="text-sm text-muted-foreground">{m.warning}</p>
    </div>
  )
}
