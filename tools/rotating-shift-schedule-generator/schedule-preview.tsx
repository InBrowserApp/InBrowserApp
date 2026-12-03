import { writeCsv } from "@workspace/record-csv"
import { PrintReportButton } from "@workspace/ui/components/tool/print-report-button"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { ScheduleDay } from "./core/schedule"
import type { Messages } from "./rotation-editor"

const pageSize = 14

export function SchedulePreview({
  schedule,
  page,
  onPage,
  messages,
  lang,
}: {
  schedule: ScheduleDay[]
  page: number
  onPage: (page: number) => void
  messages: Messages
  lang: string
}) {
  const first = page * pageSize
  const visible = schedule.slice(first, first + pageSize)
  const hasPrevious = page > 0
  const hasNext = first + pageSize < schedule.length
  const date = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
  const number = new Intl.NumberFormat(lang)

  function download() {
    const csv = writeCsv(
      [messages.date, messages.shift],
      schedule.map((day) => [day.date, messages[day.shift]])
    )
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "shift-schedule.csv"
    )
  }

  return (
    <section className="min-w-0 self-start rounded-xl border bg-card px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-semibold">
          {messages.preview}
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={download}
            disabled={schedule.length === 0}
          >
            <Download aria-hidden="true" />
            {messages.download}
          </Button>
          <PrintReportButton
            label={messages.printReport}
            disabled={schedule.length === 0}
          >
            <h1 className="text-xl font-semibold">{messages.preview}</h1>
            <ScheduleTable days={schedule} date={date} messages={messages} />
          </PrintReportButton>
        </div>
      </div>
      {visible.length > 0 ? (
        <>
          <ScheduleTable days={visible} date={date} messages={messages} />
          {schedule.length > pageSize && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
              <p
                role="status"
                className="text-sm text-muted-foreground tabular-nums"
              >
                {messages.shown
                  .replace("{start}", number.format(first + 1))
                  .replace("{end}", number.format(first + visible.length))
                  .replace("{total}", number.format(schedule.length))}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-disabled={!hasPrevious}
                  className="aria-disabled:opacity-50"
                  onClick={() => {
                    if (hasPrevious) onPage(page - 1)
                  }}
                >
                  <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
                  {messages.previous}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-disabled={!hasNext}
                  className="aria-disabled:opacity-50"
                  onClick={() => {
                    if (hasNext) onPage(page + 1)
                  }}
                >
                  {messages.next}
                  <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
                </Button>
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          {messages.emptyPreview}
        </p>
      )}
    </section>
  )
}

function ScheduleTable({
  days,
  date,
  messages,
}: {
  days: ScheduleDay[]
  date: Intl.DateTimeFormat
  messages: Messages
}) {
  return (
    <table className="mt-4 w-full table-fixed border-collapse text-start text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th
            scope="col"
            className="w-3/5 py-2 text-start font-medium print:py-1"
          >
            {messages.date}
          </th>
          <th scope="col" className="py-2 text-start font-medium print:py-1">
            {messages.shift}
          </th>
        </tr>
      </thead>
      <tbody>
        {days.map((day) => (
          <tr
            key={day.date}
            className="break-inside-avoid border-b border-border/60 last:border-0"
          >
            <td className="py-2 pe-2 tabular-nums print:py-1">
              <time dateTime={day.date}>
                {date.format(new Date(day.date + "T00:00:00Z"))}
              </time>
            </td>
            <td
              className={
                day.shift === "off"
                  ? "py-2 text-muted-foreground print:py-1"
                  : "py-2 font-medium print:py-1"
              }
            >
              {messages[day.shift]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
