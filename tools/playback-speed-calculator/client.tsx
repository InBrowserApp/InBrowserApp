import { useEffect, useId, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Eraser } from "@workspace/ui/icons"
import {
  cleanInput,
  clock,
  readDuration,
  units,
  playbackTime,
  readSpeed,
  timestamp,
} from "./core/playback"
import type english from "./messages/en.json"

export type Messages = typeof english

const speeds = [0.75, 1, 1.25, 1.5, 1.75, 2]

function FinishTime({
  lang,
  seconds,
}: Readonly<{ lang: string; seconds: number }>) {
  const [finish, setFinish] = useState("—")
  useEffect(() => {
    let timer: number
    function update() {
      const end = new Date(Date.now() + seconds * 1000)
      if (Number.isNaN(end.getTime())) {
        setFinish("—")
        return
      }
      setFinish(
        end.toLocaleString(lang, { dateStyle: "medium", timeStyle: "short" })
      )
      timer = window.setTimeout(update, 60000 - (end.getTime() % 60000))
    }
    update()
    return () => window.clearTimeout(timer)
  }, [lang, seconds])
  return <bdi>{finish}</bdi>
}

export default function PlaybackSpeedCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const hours = useRef<HTMLInputElement>(null)
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const [fields, setFields] = useState({
    hours: "1",
    minutes: "30",
    seconds: "00",
  })
  const [rate, setRate] = useState(() => number.format(1.5))
  const { duration, invalid } = readDuration(fields)
  const speed = readSpeed(rate)
  const playback = duration && speed ? playbackTime(duration, speed) : null
  const difference = duration && playback !== null ? duration - playback : 0
  const result = playback === null ? "" : clock(playback)
  const invalidDuration = invalid.length > 0
  const invalidSpeed =
    !!rate.trim() && (!speed || (!!duration && playback === null))

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="min-w-0" aria-labelledby={id + "duration"}>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span
              id={id + "duration"}
              className="font-medium [overflow-wrap:anywhere]"
            >
              {m.duration}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-9"
              onClick={() => {
                setFields({ hours: "", minutes: "", seconds: "" })
                hours.current?.focus()
              }}
            >
              <Eraser data-icon="inline-start" />
              {m.clear}
            </Button>
          </div>
          <div className="grid grid-cols-3 items-end gap-2">
            {units.map((unit) => (
              <div key={unit} className="grid min-w-0 gap-1.5">
                <Label
                  htmlFor={id + unit}
                  className="leading-snug [overflow-wrap:anywhere] text-muted-foreground"
                >
                  {m[unit]}
                </Label>
                <Input
                  ref={unit === "hours" ? hours : undefined}
                  id={id + unit}
                  className="h-11 tabular-nums rtl:text-right"
                  dir="ltr"
                  inputMode="numeric"
                  placeholder="0"
                  value={fields[unit]}
                  aria-invalid={invalid.includes(unit) || undefined}
                  aria-describedby={id + "hint"}
                  onChange={(event) =>
                    setFields({ ...fields, [unit]: event.currentTarget.value })
                  }
                  onBlur={(event) => {
                    const corrected = timestamp(event.currentTarget.value)
                    if (corrected) setFields(corrected)
                  }}
                  onPaste={(event) => {
                    const pasted = timestamp(
                      event.clipboardData.getData("text/plain")
                    )
                    if (pasted) {
                      event.preventDefault()
                      setFields(pasted)
                    }
                  }}
                />
              </div>
            ))}
          </div>
          <p
            id={id + "hint"}
            className={
              invalidDuration
                ? "mt-2 text-sm text-destructive"
                : "mt-2 text-sm text-muted-foreground"
            }
          >
            {invalidDuration ? m.durationError : m.hint}
          </p>
        </fieldset>
        <div className="grid gap-2">
          <Label htmlFor={id + "speed"} className="text-base">
            {m.speed}
          </Label>
          <div className="relative" dir="ltr">
            <Input
              id={id + "speed"}
              className="h-11 pr-9 tabular-nums rtl:text-right"
              inputMode="decimal"
              value={rate}
              required
              aria-invalid={invalidSpeed || undefined}
              aria-describedby={invalidSpeed ? id + "error" : undefined}
              onChange={(event) =>
                setRate(
                  cleanInput(event.currentTarget.value)
                    .replace(/[x×]$/i, "")
                    .trimEnd()
                )
              }
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground"
            >
              ×
            </span>
          </div>
          {invalidSpeed && (
            <p id={id + "error"} className="text-sm text-destructive">
              {m.speedError}
            </p>
          )}
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-6">
            {speeds.map((value) => {
              const selected = !!speed?.eq(value)
              return (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  className="min-h-10 px-1 transition-transform"
                  aria-pressed={selected}
                  onClick={() => setRate(number.format(value))}
                >
                  <bdi dir="ltr">{number.format(value)}×</bdi>
                </Button>
              )
            })}
          </div>
        </div>
      </div>
      <div className="grid min-w-0 content-evenly gap-5 rounded-xl border bg-muted/40 p-4 [overflow-wrap:anywhere] tabular-nums sm:p-5">
        <div role="status" className="grid gap-5">
          <div className="border-b pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium">{m.playback}</span>
              <ToolCopyButton
                key={result}
                value={result}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
                className="min-h-9"
              />
            </div>
            <div className="mt-2 text-4xl font-semibold">
              <bdi dir="ltr">{result || "—"}</bdi>
            </div>
          </div>
          <div>
            <div className="text-muted-foreground">
              {difference > 0
                ? m.saved
                : difference < 0
                  ? m.added
                  : m.difference}
            </div>
            <div className="mt-1 text-2xl font-semibold">
              <bdi dir="ltr">{result ? clock(Math.abs(difference)) : "—"}</bdi>
            </div>
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">{m.finish}</div>
          <div className="mt-1 text-lg font-semibold">
            {playback === null ? (
              "—"
            ) : (
              <FinishTime lang={lang} seconds={playback} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
