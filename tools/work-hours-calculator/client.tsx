import { useId, useState } from "react"

import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { calculateShift, getDurationParts } from "./core/work-hours"
import type { Shift } from "./core/work-hours"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const emptyShift: Shift = { start: "", end: "", breakMinutes: "" }
const weekdayDates = Array.from(
  { length: 7 },
  (_, index) => new Date(Date.UTC(2024, 0, index + 1))
)
const exampleWeek = [
  ...Array<Shift>(4).fill({ start: "09:00", end: "17:30", breakMinutes: "30" }),
  { start: "22:00", end: "06:00", breakMinutes: "30" },
  emptyShift,
  emptyShift,
]
const fields = ["start", "end", "breakMinutes"] as const

// A shared grid keeps the column headings aligned with the day rows.
const desktopColumns =
  "lg:grid-cols-[minmax(6.5rem,1fr)_repeat(3,minmax(0,1fr))_minmax(5.5rem,0.8fr)]"

function WorkHoursCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [shifts, setShifts] = useState(() => weekdayDates.map(() => emptyShift))
  const weekday = new Intl.DateTimeFormat(lang, {
    weekday: "long",
    timeZone: "UTC",
  })
  const hours = new Intl.NumberFormat(lang, { useGrouping: false })
  const minutes = new Intl.NumberFormat(lang, {
    minimumIntegerDigits: 2,
    useGrouping: false,
  })
  const decimal = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  const rows = shifts.map((shift, index) => ({
    shift,
    day: weekday.format(weekdayDates[index]),
    result: calculateShift(shift, lang),
  }))
  const hasEntries = rows.some(({ result }) => result.status !== "empty")
  const hasErrors = rows.some(
    ({ result }) => result.status !== "empty" && result.status !== "complete"
  )
  const total = rows.reduce(
    (sum, { result }) =>
      sum + (result.status === "complete" ? result.minutes : 0),
    0
  )

  function formatDuration(value: number) {
    const parts = getDurationParts(value)
    return `${hours.format(parts.hours)}:${minutes.format(parts.minutes)}`
  }

  function downloadTimesheet() {
    const toDecimal = (value: number) => (value / 60).toFixed(2)
    const completed = rows.flatMap(({ day, shift, result }) =>
      result.status === "complete"
        ? [
            [
              day,
              shift.start,
              shift.end,
              String(result.breakMinutes),
              toDecimal(result.minutes),
            ],
          ]
        : []
    )
    const csv = writeCsv(
      [
        messages.day,
        messages.start,
        messages.end,
        messages.breakMinutes,
        messages.decimalHours,
      ],
      [...completed, [messages.weeklyTotal, "", "", "", toDecimal(total)]]
    )
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "timesheet.csv"
    )
  }

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b px-4 py-4 sm:px-6">
        <h2 id={`${id}-heading`} className="font-heading text-lg font-semibold">
          {messages.timesheet}
        </h2>
        {hasEntries ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShifts(weekdayDates.map(() => emptyShift))}
          >
            <RotateCcw aria-hidden="true" />
            {messages.clear}
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShifts(exampleWeek)}
          >
            {messages.example}
          </Button>
        )}
      </div>

      <div className="px-4 sm:px-6">
        <div
          aria-hidden="true"
          className={`hidden gap-4 border-b py-3 text-sm font-medium text-muted-foreground lg:grid ${desktopColumns}`}
        >
          <span>{messages.day}</span>
          {fields.map((field) => (
            <span key={field}>{messages[field]}</span>
          ))}
          <span className="text-end">{messages.worked}</span>
        </div>

        <div className="divide-y">
          {rows.map(({ shift, day, result }, index) => {
            const rowId = `${id}-${index}`
            const error =
              result.status === "empty" || result.status === "complete"
                ? undefined
                : messages[result.status]

            return (
              <div
                key={day}
                className={`grid grid-cols-2 items-center gap-x-3 gap-y-2 py-3 sm:grid-cols-6 lg:gap-x-4 ${desktopColumns}`}
              >
                <span
                  id={`${rowId}-day`}
                  className="font-medium sm:col-span-3 lg:col-span-1"
                >
                  {day}
                </span>
                {fields.map((field) => {
                  const inputId = `${rowId}-${field}`
                  const invalid =
                    result.status === "missingTime"
                      ? field !== "breakMinutes" && !shift[field]
                      : Boolean(error) && field === "breakMinutes"
                  return (
                    <div
                      key={field}
                      className="min-w-0 sm:col-span-2 lg:col-span-1"
                    >
                      <label
                        htmlFor={inputId}
                        id={`${inputId}-label`}
                        className="mb-1.5 block text-xs font-medium text-muted-foreground lg:sr-only"
                      >
                        {messages[field]}
                      </label>
                      <Input
                        id={inputId}
                        type={field === "breakMinutes" ? "text" : "time"}
                        inputMode={
                          field === "breakMinutes" ? "numeric" : undefined
                        }
                        placeholder={
                          field === "breakMinutes" ? hours.format(0) : undefined
                        }
                        dir="ltr"
                        className="min-w-0 tabular-nums"
                        value={shift[field]}
                        aria-labelledby={`${rowId}-day ${inputId}-label`}
                        aria-invalid={invalid || undefined}
                        aria-describedby={
                          invalid ? `${rowId}-error` : undefined
                        }
                        onChange={(event) => {
                          const value = event.target.value
                          setShifts((current) =>
                            current.map((item, i) =>
                              i === index ? { ...item, [field]: value } : item
                            )
                          )
                        }}
                      />
                      {field === "end" &&
                        result.status === "complete" &&
                        result.nextDay && (
                          <span className="mt-1 block text-xs text-muted-foreground">
                            {messages.nextDay}
                          </span>
                        )}
                    </div>
                  )
                })}
                <span className="col-start-2 row-start-1 text-end text-sm font-semibold tabular-nums sm:col-span-3 sm:col-start-4 lg:col-span-1 lg:col-start-auto lg:row-start-auto">
                  <span className="sr-only">{messages.worked} </span>
                  {result.status === "complete" ? (
                    <bdi>{formatDuration(result.minutes)}</bdi>
                  ) : (
                    "—"
                  )}
                </span>
                {error && (
                  <p
                    id={`${rowId}-error`}
                    className="col-span-full text-xs text-destructive"
                  >
                    {error}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t bg-muted/40 px-4 py-4 sm:px-6">
        <div role="status">
          <h3 className="text-sm font-medium">{messages.weeklyTotal}</h3>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1 tabular-nums">
            <bdi className="font-heading text-3xl font-semibold">
              {hasErrors ? "—" : formatDuration(total)}
            </bdi>
            {!hasErrors && (
              <span className="text-sm text-muted-foreground">
                {messages.decimalHours}{" "}
                <bdi className="font-medium text-foreground">
                  {decimal.format(total / 60)}
                </bdi>
              </span>
            )}
          </div>
          {hasErrors && (
            <p className="mt-1 text-sm text-muted-foreground">
              {messages.pendingTotal}
            </p>
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={downloadTimesheet}
          disabled={!hasEntries || hasErrors}
        >
          <Download aria-hidden="true" />
          {messages.download}
        </Button>
      </div>
    </section>
  )
}

export default WorkHoursCalculator
