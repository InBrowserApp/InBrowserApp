import { useId, useState } from "react"

import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Landmark } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { formatAmount } from "./amount-date"
import type { Messages } from "./messages"
import { difference, exportDifferences } from "./reconcile"
import type { ResultRow } from "./reconcile"

function formatDisplayAmount(amount: bigint, currency?: string) {
  const value = formatAmount(amount)
  if (!currency) return value
  const { minimumFractionDigits } = new Intl.NumberFormat("en", {
    style: "currency",
    currency,
  }).resolvedOptions()
  const [whole, fraction = ""] = value.split(".")
  const digits = fraction.padEnd(minimumFractionDigits ?? 0, "0")
  return digits ? `${whole}.${digits}` : whole
}

function Amount({
  label,
  amount,
  currency,
}: {
  label: string
  amount?: bigint
  currency?: string
}) {
  return (
    <div className="grid min-w-0 grid-rows-[1fr_auto] gap-1">
      <dt className="text-xs [overflow-wrap:anywhere] text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm font-medium [overflow-wrap:anywhere] tabular-nums">
        {amount === undefined ? (
          "—"
        ) : (
          <bdi>
            {formatDisplayAmount(amount, currency)} {currency}
          </bdi>
        )}
      </dd>
    </div>
  )
}

export function Report({
  rows,
  ran,
  lang,
  messages,
}: {
  rows: ResultRow[] | null
  ran: boolean
  lang: string
  messages: Messages
}) {
  const headingId = useId()
  const [expanded, setExpanded] = useState<{
    rows: ResultRow[]
    count: number
  }>()
  const count = expanded && expanded.rows === rows ? expanded.count : 8
  const number = new Intl.NumberFormat(lang)
  const review = rows?.filter((row) => row.status !== "matched") ?? []
  const matched = rows?.filter((row) => row.status === "matched") ?? []

  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 rounded-xl border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={headingId} className="text-base font-semibold">
          {messages.report}
        </h2>
        {rows && review.length > 0 && (
          <Button
            variant="outline"
            onClick={() =>
              downloadBlob(
                new Blob([exportDifferences(rows)], {
                  type: "text/csv;charset=utf-8",
                }),
                "stripe-payout-differences.csv"
              )
            }
          >
            <Download data-icon="inline-start" />
            {messages.export}
          </Button>
        )}
      </div>
      {rows ? (
        <>
          <dl
            className="grid grid-cols-3 gap-2 rounded-lg border bg-muted/35 p-3"
            role="status"
            aria-atomic="true"
          >
            {(
              [
                [messages.payouts, rows.filter((row) => row.payout).length],
                [messages.matched, matched.length],
                [messages.reportsNeedReview, review.length],
              ] as const
            ).map(([label, amount]) => (
              <div
                key={label}
                className="grid min-w-0 grid-rows-[1fr_auto] gap-1"
              >
                <dt className="text-xs [overflow-wrap:anywhere] text-muted-foreground">
                  {label}
                </dt>
                <dd className="text-lg font-semibold tabular-nums">
                  {number.format(amount)}
                </dd>
              </div>
            ))}
          </dl>
          {!review.length && (
            <p className="text-sm text-muted-foreground">
              {messages.emptyReport}
            </p>
          )}
          <ul className="divide-y">
            {[...review, ...matched].slice(0, count).map((row) => {
              const { payout, credit, status } = row
              const bankRow =
                credit &&
                messages.row.replace("{row}", number.format(credit.row))
              return (
                <li
                  key={payout?.id ?? credit?.row}
                  className="grid min-w-0 gap-2 py-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 text-sm font-medium [overflow-wrap:anywhere]">
                      {payout ? (
                        <>
                          <span className="sr-only">{messages.payoutId} </span>
                          <bdi>{payout.id}</bdi>
                        </>
                      ) : (
                        bankRow
                      )}
                    </div>
                    <Badge
                      className="max-w-full whitespace-normal"
                      variant={status === "matched" ? "outline" : "secondary"}
                    >
                      {messages[status]}
                    </Badge>
                  </div>
                  <p className="text-xs [overflow-wrap:anywhere] text-muted-foreground">
                    {payout && <bdi>{payout.date}</bdi>}
                    {credit &&
                      (payout ? (
                        <>
                          {" "}
                          · {bankRow} · <bdi>{credit.date}</bdi>
                        </>
                      ) : (
                        <>
                          <bdi>{credit.date}</bdi> ·{" "}
                          <bdi>{credit.reference}</bdi>
                        </>
                      ))}
                  </p>
                  <dl className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {payout && (
                      <Amount
                        label={messages.stripeNet}
                        amount={payout.net}
                        currency={payout.currency}
                      />
                    )}
                    <Amount
                      label={messages.received}
                      amount={credit?.amount}
                      currency={credit?.currency}
                    />
                    {payout && (
                      <>
                        <Amount
                          label={messages.fees}
                          amount={payout.fees}
                          currency={payout.currency}
                        />
                        <Amount
                          label={messages.refunds}
                          amount={payout.refunds}
                          currency={payout.currency}
                        />
                        <Amount
                          label={messages.difference}
                          amount={difference(row)}
                          currency={payout.currency}
                        />
                      </>
                    )}
                  </dl>
                </li>
              )
            })}
          </ul>
          {rows.length > count && (
            <Button
              variant="outline"
              className="justify-self-start"
              onClick={() => setExpanded({ rows, count: count + 8 })}
            >
              {messages.showMore}
            </Button>
          )}
        </>
      ) : (
        <div className="grid min-h-32 content-center justify-items-center gap-2 rounded-lg border border-dashed bg-muted/30 p-4 text-center text-sm text-muted-foreground">
          <Landmark className="size-6" aria-hidden="true" />
          <p>{ran ? messages.staleResults : messages.emptyResults}</p>
        </div>
      )}
    </section>
  )
}
