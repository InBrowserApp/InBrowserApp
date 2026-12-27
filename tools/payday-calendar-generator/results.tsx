import { useState } from "react"
import { toISODate } from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import { calendar, csv, type calculate, type Messages } from "./paydays"

const action = "h-auto min-h-11 max-w-full whitespace-normal"
const hint = "text-sm text-muted-foreground"

export function Results({
  plan,
  lang,
  messages: m,
}: {
  plan: NonNullable<ReturnType<typeof calculate>["plan"]>
  lang: string
  messages: Messages
}) {
  const [failed, setFailed] = useState(false)
  const number = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const dateOptions = { calendar: "gregory", timeZone: "UTC" }
  const month = new Intl.DateTimeFormat(lang, { ...dateOptions, month: "long" })
    .format
  const day = new Intl.DateTimeFormat(lang, {
    ...dateOptions,
    weekday: "short",
    day: "numeric",
  }).format
  const monthName = (i: number) => month(Date.UTC(2024, i, 1))
  async function save(type: "ics" | "csv") {
    setFailed(false)
    try {
      const data =
        type === "ics"
          ? await calendar(plan.payments, m)
          : "\uFEFF" + csv(plan.payments, m)
      const mime = type === "ics" ? "text/calendar" : "text/csv"
      downloadBlob(
        new Blob([data], { type: mime + ";charset=utf-8" }),
        "paydays-" + plan.year + "." + type
      )
    } catch {
      setFailed(true)
    }
  }
  return (
    <>
      <div role="status" className="flex flex-wrap items-start gap-x-8 gap-y-3">
        <div>
          <p className={hint}>{m.total.replace("{year}", number(plan.year))}</p>
          <p className="text-3xl font-semibold tabular-nums">
            {number(plan.payments.length)}
          </p>
        </div>
        {plan.extra.length > 0 && (
          <div>
            <p className={hint}>{m.extra}</p>
            <p className="font-medium">
              {new Intl.ListFormat(lang).format(plan.extra.map(monthName))}
            </p>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button className={action} onClick={() => save("ics")}>
          <Download />
          {m.ics}
        </Button>
        <Button
          className={action}
          variant="outline"
          onClick={() => save("csv")}
        >
          <Download />
          {m.csv}
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
      <table className="w-full text-sm tabular-nums [&_thead]:max-sm:text-xs">
        <thead>
          <tr className="text-muted-foreground">
            <th className="pe-3 pb-2 text-start font-medium">{m.month}</th>
            <th className="pe-3 pb-2 text-start font-medium">{m.dates}</th>
            <th className="w-1 pb-2 text-end font-medium whitespace-nowrap">
              <span className="max-sm:sr-only">{m.count}</span>
              <span aria-hidden="true" className="px-2 sm:hidden">
                #
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {plan.months.map((payments, i) => (
            <tr key={i} className="border-t">
              <th
                scope="row"
                className="py-2 pe-3 text-start font-medium whitespace-nowrap"
              >
                {monthName(i)}
              </th>
              <td className="py-2 pe-3">
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {payments.length
                    ? payments.map(({ scheduled, date }, index) => (
                        <time
                          className="whitespace-nowrap"
                          key={index}
                          dateTime={toISODate(date)}
                          title={m.scheduled + " · " + toISODate(scheduled)}
                        >
                          {day(date)}
                        </time>
                      ))
                    : "—"}
                </div>
              </td>
              <td className="py-2 text-end">
                <span
                  className={
                    plan.extra.includes(i)
                      ? "rounded-md bg-primary px-2 py-1 font-medium text-primary-foreground"
                      : "px-2"
                  }
                >
                  {number(payments.length)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
