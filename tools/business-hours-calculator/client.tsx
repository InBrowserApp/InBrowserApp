import { useEffect, useId, useState } from "react"
import {
  shiftCalendarDays,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, initial, type Settings } from "./core/hours"
import type english from "./messages/en.json"
export type Messages = typeof english
function defaults() {
  const today = toLocalISODate(new Date())
  return {
    ...initial,
    start: today + "T09:00",
    end: toISODate(shiftCalendarDays(new Date(today), 7)!) + "T09:00",
  }
}
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "grid min-w-0 gap-3 min-[360px]:grid-cols-2"
const label = "grid min-w-0 content-start gap-2 text-sm font-medium"
export default function BusinessHoursCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [s, set] = useState<Settings>(initial)
  const ready = s !== initial
  useEffect(() => set(defaults()), [])
  const id = useId()
  const result = calculate(s)
  const add = s.mode === "add"
  const error = ready ? result.error : undefined
  const scheduleError =
    error === "work" || error === "pause" || error === "holiday"
  const alert = error && (
    <p id={id + "error"} role="alert" className="text-sm text-destructive">
      {m[error]}
    </p>
  )
  const total = result.total
  const weekday = new Intl.DateTimeFormat(lang, {
    weekday: "short",
    timeZone: "UTC",
  })
  const full = new Intl.DateTimeFormat(lang, {
    weekday: "long",
    timeZone: "UTC",
  })
  const decimal =
    total !== undefined
      ? (total / 60).toLocaleString(lang, { maximumFractionDigits: 4 })
      : ""
  const duration =
    total === undefined
      ? ""
      : Math.floor(total / 60).toLocaleString(lang, { useGrouping: false }) +
        ":" +
        (total % 60).toLocaleString(lang, { minimumIntegerDigits: 2 })
  const deadline = result.deadline
    ? new Date(result.deadline + "Z").toLocaleString(lang, {
        timeZone: "UTC",
        calendar: "gregory",
        dateStyle: "full",
        timeStyle: "short",
      })
    : ""
  const main = add ? deadline : duration
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy = main
    ? [
        m.start + " · " + isolate(s.start.replace("T", " ")),
        add
          ? m.deadline + " · " + deadline
          : m.end + " · " + isolate(s.end.replace("T", " ")),
        m.result + " · " + isolate(duration),
        m.decimal + " · " + isolate(decimal),
      ].join("\n")
    : ""
  function field(
    k: "open" | "close" | "from" | "to" | "start" | "end" | "hours" | "minutes"
  ) {
    const date = k === "start" || k === "end"
    const number = k === "hours" || k === "minutes"
    return (
      <label className={label}>
        {m[k]}
        <Input
          className="h-11 min-w-0 font-normal tabular-nums md:text-base dark:scheme-dark"
          dir="ltr"
          type={date ? "datetime-local" : number ? "text" : "time"}
          inputMode={number ? "numeric" : undefined}
          min={date ? "0001-01-01T00:00" : undefined}
          max={date ? "9999-12-31T23:59" : undefined}
          value={s[k]}
          onChange={(e) => set({ ...s, [k]: e.target.value })}
        />
      </label>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <label className={label}>
          {m.mode}
          <select
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={s.mode}
            onChange={(e) =>
              set({ ...s, mode: e.target.value as Settings["mode"] })
            }
          >
            <option value="count">{m.count}</option>
            <option value="add">{m.add}</option>
          </select>
        </label>
        {field("start")}
        {add ? (
          <div className={row}>
            {field("hours")}
            {field("minutes")}
          </div>
        ) : (
          field("end")
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <div className="grid min-w-0 gap-2 border-t pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{add ? m.deadline : m.result}</h2>
            <ToolCopyButton
              key={copy}
              value={copy}
              disabled={!main}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-11 max-w-full whitespace-normal"
            />
          </div>
          {error && !scheduleError ? (
            alert
          ) : (
            <output className="grid gap-2">
              <strong className="text-2xl font-semibold text-balance tabular-nums">
                <bdi dir={add ? "auto" : "ltr"}>{main || "—"}</bdi>
              </strong>
              {main && (
                <span className="text-sm text-muted-foreground">
                  {add && (
                    <>
                      <bdi dir="ltr">{duration}</bdi> ·{" "}
                    </>
                  )}
                  {m.decimal} · <bdi dir="ltr">{decimal}</bdi>
                </span>
              )}
            </output>
          )}
        </div>
      </fieldset>
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h2 className="font-medium">{m.schedule}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => set(defaults())}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">{m.days}</legend>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
            {[1, 2, 3, 4, 5, 6, 0].map((day, i) => {
              const date = Date.UTC(2024, 0, i + 1)
              const on = s.days.includes(day)
              return (
                <Button
                  key={day}
                  className="h-auto min-h-11 min-w-0 px-1 whitespace-normal"
                  aria-label={full.format(date)}
                  aria-pressed={on}
                  variant={on ? "default" : "outline"}
                  onClick={() =>
                    set({
                      ...s,
                      days: on
                        ? s.days.filter((d) => d !== day)
                        : [...s.days, day],
                    })
                  }
                >
                  {weekday.format(date)}
                </Button>
              )
            })}
          </div>
        </fieldset>
        <div className={row}>
          {field("open")}
          {field("close")}
        </div>
        {error === "work" && alert}
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={s.pause}
            onChange={(e) => set({ ...s, pause: e.target.checked })}
          />
          {m.break}
        </label>
        {s.pause && (
          <div className={row}>
            {field("from")}
            {field("to")}
          </div>
        )}
        {error === "pause" && alert}
        <label className={label}>
          {m.holidays}
          <Textarea
            dir="ltr"
            aria-invalid={error === "holiday"}
            aria-describedby={error === "holiday" ? id + "error" : id}
            className="min-h-20 font-normal tabular-nums"
            rows={2}
            value={s.holidays}
            onChange={(e) => set({ ...s, holidays: e.target.value })}
          />
        </label>
        {error === "holiday" ? (
          alert
        ) : (
          <p id={id} className="-mt-2 text-sm text-muted-foreground">
            {m.hint}
          </p>
        )}
      </fieldset>
    </div>
  )
}
