import { useState, type KeyboardEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Undo2 } from "@workspace/ui/icons"
import { calendar, type names } from "@workspace/calendar-date/month"
import type { Day, Input, Messages } from "./planner"

const mark = "ring-2 ring-inset ring-sky-600 dark:ring-sky-400"
const off =
  "bg-teal-100 text-teal-950 hover:bg-teal-200 dark:bg-teal-900 dark:text-teal-50 dark:hover:bg-teal-800"
export const weekdays = [1, 2, 3, 4, 5, 6, 0]
export function WorkCalendar({
  days,
  input,
  lang,
  labels,
  m,
  update,
}: {
  days: Day[]
  input: Input
  lang: string
  labels: ReturnType<typeof names>["weekdays"]
  m: Messages
  update: (change: Partial<Input>) => void
}) {
  const [month, setMonth] = useState(0)
  const months = [...new Set(days.map((d) => d.iso.slice(0, 7)))]
  const visible = days.filter((d) => d.iso.startsWith(months[month]!))
  const first = visible[0]!.date
  const { title, weeks } = calendar(
    first.getUTCFullYear(),
    first.getUTCMonth(),
    1,
    lang
  )
  const startCell = weeks[0]!.findIndex(Boolean) + first.getUTCDate() - 1
  const date = new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    calendar: "gregory",
    dateStyle: "full",
  }).format
  const [active, setActive] = useState(0)
  function move(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (e.ctrlKey || e.altKey || e.metaKey) return
    const direction =
      getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
    const steps: Record<string, number> = {
      ArrowUp: -7,
      ArrowDown: 7,
      ArrowRight: direction,
      ArrowLeft: -direction,
    }
    const step = steps[e.key]
    if (!step) return
    e.preventDefault()
    e.currentTarget.parentElement?.querySelectorAll("button")[i + step]?.focus()
  }
  function toggle(day: Day) {
    const changes = { ...input.changes }
    const work = !day.work
    if (work === input.week.includes(day.date.getUTCDay()))
      delete changes[day.iso]
    else changes[day.iso] = work
    update({ changes })
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-1">
        <h2 className="font-semibold">{m.calendar}</h2>
        <Button
          variant="ghost"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          disabled={!Object.keys(input.changes).length}
          onClick={() => update({ changes: {} })}
        >
          <Undo2 />
          {m.clear}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      <div className="flex items-center justify-between gap-2">
        <Button
          variant="outline"
          className="size-11"
          aria-label={m.previous}
          disabled={month === 0}
          onClick={() => setMonth(month - 1)}
        >
          <ChevronLeft className="rtl:rotate-180" />
        </Button>
        <p aria-live="polite" className="font-medium">
          {title}
        </p>
        <Button
          variant="outline"
          className="size-11"
          aria-label={m.next}
          disabled={month + 1 === months.length}
          onClick={() => setMonth(month + 1)}
        >
          <ChevronRight className="rtl:rotate-180" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {weekdays.map((i) => (
          <span key={i} className="pb-1 text-xs text-muted-foreground">
            {labels[i]!.short}
          </span>
        ))}
        {weeks.flat().map((text, cell) => {
          const i = cell - startCell
          const day = visible[i]
          if (!day)
            return (
              <span
                className="grid h-11 place-items-center text-sm text-muted-foreground/60"
                key={cell}
              >
                {text}
              </span>
            )
          const changed = day.iso in input.changes
          return (
            <Button
              key={day.iso}
              variant={day.work ? "outline" : "default"}
              className={[
                "h-11 min-w-0 px-0 tabular-nums",
                day.work ? "" : off,
                changed ? mark : "",
              ].join(" ")}
              tabIndex={i === Math.min(active, visible.length - 1) ? 0 : -1}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => move(e, i)}
              aria-label={[
                date(day.date),
                day.work ? m.work : m.off,
                changed && m.changed,
              ]
                .filter(Boolean)
                .join(", ")}
              onClick={() => toggle(day)}
            >
              {text}
            </Button>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
        {[
          [m.work, "border border-input"],
          [m.off, off],
          [m.changed, mark],
        ].map(([text, cls]) => (
          <span key={text} className="flex items-center gap-1.5">
            <span className={"size-4 shrink-0 rounded " + cls} />
            {text}
          </span>
        ))}
      </div>
    </>
  )
}
