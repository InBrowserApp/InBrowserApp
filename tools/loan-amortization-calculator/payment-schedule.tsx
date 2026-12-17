import type { Decimal } from "decimal.js"

import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { Payment } from "@workspace/loan-amortization"
import type englishMessages from "./messages/en.json"

const pageSize = 12
const columns = ["payment", "principal", "interest", "balance"] as const

export function PaymentSchedule({
  lang,
  messages,
  payments,
  formatMoney,
  page,
  onPage,
}: {
  lang: string
  messages: typeof englishMessages
  payments: Payment[]
  formatMoney: (value: Decimal) => string
  page: number
  onPage: (page: number) => void
}) {
  const integer = new Intl.NumberFormat(lang)
  const first = page * pageSize
  const rows = payments.slice(first, first + pageSize)
  const hasPrevious = page > 0
  const hasNext = first + pageSize < payments.length

  function download() {
    const csv = writeCsv(
      [messages.month, ...columns.map((field) => messages[field])],
      payments.map((payment) => [
        String(payment.month),
        ...columns.map((field) => payment[field].toFixed(2)),
      ])
    )
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "loan-amortization.csv"
    )
  }

  return (
    <section className="min-w-0 rounded-xl border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-lg font-semibold">
          {messages.schedule}
        </h2>
        <Button type="button" variant="outline" onClick={download}>
          <Download aria-hidden="true" />
          {messages.download}
        </Button>
      </div>
      <div
        className="mt-3 overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep the payment table keyboard-scrollable.
        tabIndex={0}
        role="region"
        aria-label={messages.schedule}
      >
        <table className="w-full min-w-[28rem] border-collapse text-sm tabular-nums">
          <thead>
            <tr className="border-b text-muted-foreground">
              <th
                scope="col"
                className="sticky start-0 border-e bg-card py-2 pe-2 text-start font-medium"
              >
                {messages.month}
              </th>
              {columns.map((field) => (
                <th
                  scope="col"
                  key={field}
                  className="py-2 ps-3 text-end font-medium"
                >
                  {messages[field]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((payment) => (
              <tr
                key={payment.month}
                className="border-b border-border/60 last:border-0"
              >
                <td className="sticky start-0 border-e bg-card py-2 pe-2">
                  {integer.format(payment.month)}
                </td>
                {columns.map((field) => (
                  <td key={field} className="py-2 ps-3 text-end">
                    <bdi>{formatMoney(payment[field])}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {payments.length > pageSize && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <p role="status" className="text-sm text-muted-foreground">
            {messages.shown
              .replace("{start}", integer.format(first + 1))
              .replace("{end}", integer.format(first + rows.length))
              .replace("{total}", integer.format(payments.length))}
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
    </section>
  )
}
