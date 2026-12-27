import { Button } from "@workspace/ui/components/ui/button"
import {
  ArrowDown,
  ArrowUp,
  Download,
  List,
  TriangleAlert,
} from "@workspace/ui/icons"
import { useState, type ReactNode } from "react"
import type { Mapping, tableFor } from "./core/data"
import type { Messages } from "./copy"
import { formatAmount } from "./core/amount"
import type { convertRows } from "./core/transactions"

export type StatementOutput = {
  name: string
  header: number
  table: ReturnType<typeof tableFor>
  mapping: Mapping
  result: ReturnType<typeof convertRows> | null
}
export type StatementAdapter = {
  validate: (table: StatementOutput["table"]) => string | null
  render: (statement: StatementOutput) => ReactNode
}

const previewSize = 12

export function Preview({
  m,
  lang,
  result,
  currency,
  download,
  blocked,
}: {
  m: Messages
  lang: string
  result: ReturnType<typeof convertRows> | null
  currency: string
  download: () => void
  blocked: boolean
}) {
  const [showRows, setShowRows] = useState(false)
  const count = new Intl.NumberFormat(lang)
  const dateFormat = new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
    timeZone: "UTC",
  })
  const transactions = result?.transactions ?? []
  return (
    <section className="min-w-0 space-y-4 p-4 sm:p-5" aria-label={m.preview}>
      <div>
        <h2 className="font-heading text-lg font-semibold">{m.preview}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{m.directionHint}</p>
      </div>
      {result && transactions.length > 0 ? (
        <>
          <dl className="grid gap-2 sm:grid-cols-3">
            {[
              {
                label: m.count,
                value: count.format(transactions.length),
                Icon: List,
                color: "",
              },
              {
                label: m.in,
                value: formatAmount(result.income, lang, true),
                Icon: ArrowDown,
                color: "text-emerald-700 dark:text-emerald-400",
              },
              {
                label: m.out,
                value: formatAmount(-result.out, lang),
                Icon: ArrowUp,
                color: "",
              },
            ].map(({ label, value, Icon, color }) => (
              <div
                key={label}
                className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 rounded-lg border bg-muted/25 px-3 py-2 sm:block"
              >
                <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon
                    aria-hidden="true"
                    className={"size-3.5 shrink-0 " + color}
                  />
                  {label}
                </dt>
                <dd
                  className={
                    "text-base font-semibold break-all tabular-nums sm:mt-1 " +
                    color
                  }
                >
                  <bdi>{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-xs [overflow-wrap:anywhere] sm:table-fixed sm:text-sm">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr>
                  <th
                    scope="col"
                    className="w-[27%] px-1.5 py-2 text-start font-medium sm:px-3"
                  >
                    {m.date}
                  </th>
                  <th
                    scope="col"
                    className="px-1.5 py-2 text-start font-medium sm:px-3"
                  >
                    {m.description}
                  </th>
                  <th
                    scope="col"
                    className="w-[28%] px-1.5 py-2 text-end font-medium sm:px-3"
                  >
                    {m.amount}{" "}
                    {currency && (
                      <bdi className="block text-xs sm:inline">{currency}</bdi>
                    )}
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions
                  .slice(0, previewSize)
                  .map(({ date, description, amount, row }) => (
                    <tr key={row} className="border-t">
                      <td className="px-1.5 py-2 text-muted-foreground tabular-nums max-sm:[overflow-wrap:normal] sm:px-3">
                        <bdi>{dateFormat.format(new Date(date))}</bdi>
                      </td>
                      <td className="px-1.5 py-2 break-words sm:px-3">
                        <bdi>{description || "—"}</bdi>
                      </td>
                      <td
                        className={
                          "px-1.5 py-2 text-end tabular-nums max-sm:whitespace-nowrap sm:px-3 sm:break-all " +
                          (amount > 0n
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "")
                        }
                      >
                        <bdi>{formatAmount(amount, lang, true)}</bdi>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          {transactions.length > previewSize && (
            <p className="text-xs text-muted-foreground">
              {m.previewLimit.replace("{count}", count.format(previewSize))}
            </p>
          )}
        </>
      ) : (
        <p
          role="status"
          className="rounded-lg border border-dashed p-5 text-sm text-muted-foreground"
        >
          {result ? m.noTransactions : m.mappingNeeded}
        </p>
      )}
      {result && result.skipped.length > 0 && (
        <details
          onToggle={(e) => setShowRows(e.currentTarget.open)}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <summary className="cursor-pointer font-medium">
            <TriangleAlert
              aria-hidden="true"
              className="mx-1 inline size-4 text-amber-600 dark:text-amber-400"
            />
            {m.rowsSkipped.replace(
              "{count}",
              count.format(result.skipped.length)
            )}
          </summary>
          {showRows && (
            <p className="mt-2 max-h-40 overflow-auto whitespace-pre-line text-muted-foreground">
              {result.skipped
                .map(
                  ({ row, reason }) =>
                    m.row.replace("{number}", count.format(row)) +
                    " · " +
                    m[reason]
                )
                .join("\n")}
            </p>
          )}
        </details>
      )}
      <div className="flex justify-end">
        <Button
          type="button"
          disabled={blocked || transactions.length === 0}
          onClick={download}
          className="w-full sm:w-auto"
        >
          <Download aria-hidden="true" /> {m.download}
        </Button>
      </div>
    </section>
  )
}
