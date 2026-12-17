import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { dayMs, monthStart, streak } from "./core/history"
import type { Messages } from "./client"

export function Calendar({
  lang,
  m,
  today,
  days,
  toggle,
}: {
  lang: string
  m: Messages
  today: number
  days: number[]
  toggle?: (day: number) => void
}) {
  const [view, setView] = useState<number>()
  const current = monthStart(today)
  const start = Math.min(view ?? current, current)
  const end = monthStart(start, 1)
  const checked = new Set(days)
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(lang, {
      calendar: "gregory",
      timeZone: "UTC",
      ...options,
    })
  const title = format({ year: "numeric", month: "long" }).format(start * dayMs)
  const weekday = format({
    weekday: ["ar", "he", "th", "vi"].includes(lang) ? "narrow" : "short",
  })
  const label = format({ dateStyle: "full" })
  const offset = (new Date(start * dayMs).getUTCDay() + 6) % 7
  const number = new Intl.NumberFormat(lang)
  const count = days.filter((d) => d >= start && d < end).length
  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex items-center justify-between gap-1">
        <Button
          variant="ghost"
          size="icon"
          aria-label={m.previous}
          title={m.previous}
          disabled={start <= 0 || !toggle}
          onClick={() => setView(monthStart(start, -1))}
        >
          <ChevronLeft className="rtl:rotate-180" />
        </Button>
        <h3 aria-live="polite" className="text-center font-medium">
          {title}
        </h3>
        <Button
          variant="ghost"
          size="icon"
          aria-label={m.next}
          title={m.next}
          disabled={!toggle || start === current}
          onClick={() => setView(end === current ? undefined : end)}
        >
          <ChevronRight className="rtl:rotate-180" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="pb-1 text-xs text-muted-foreground">
            {weekday.format((start - offset + i) * dayMs)}
          </span>
        ))}
        {Array.from({ length: end - start }, (_, i) => {
          const day = start + i
          const done = checked.has(day)
          return (
            <button
              type="button"
              key={day}
              style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              aria-label={label.format(day * dayMs)}
              aria-pressed={done}
              aria-current={day === today ? "date" : undefined}
              disabled={!toggle || day > today}
              onClick={() => toggle?.(day)}
              className="h-10 min-w-0 rounded-md bg-muted/60 tabular-nums focus-visible:outline-2 focus-visible:outline-ring enabled:cursor-pointer enabled:hover:ring-1 disabled:opacity-40 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-[current=date]:ring-2 aria-[current=date]:ring-primary aria-[current=date]:ring-offset-1"
            >
              {number.format(i + 1)}
            </button>
          )
        })}
      </div>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        {[
          [m.monthCount, number.format(count)],
          [m.streak, number.format(streak(checked, today))],
        ].map(([key, value]) => (
          <div
            key={key}
            className="flex flex-col-reverse justify-end rounded-lg bg-muted/50 p-3"
          >
            <dt className="text-muted-foreground">{key}</dt>
            <dd className="text-xl font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      {start !== current && (
        <Button
          disabled={!toggle}
          variant="outline"
          onClick={() => setView(undefined)}
        >
          {m.today}
        </Button>
      )}
    </div>
  )
}
