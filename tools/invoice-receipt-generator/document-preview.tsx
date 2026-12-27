import type { Decimal } from "decimal.js"

import { totalLines } from "./core/amounts"
import type { InvoiceLine } from "./core/amounts"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
export type DocumentMode = "invoice" | "receipt"

export type DocumentPreview = {
  mode: DocumentMode
  number: string
  currency: string
  date: string
  detail: string
  seller: string
  customer: string
  taxPercent?: string
  destination?: { label: string; value: string }
  notes: string
  lines: {
    id: number
    description: string
    quantity: string
    unitPrice: string
    amount: string
  }[]
  amounts: { subtotal: string; tax: string; total: string } | null
}

function formatExact(format: Intl.NumberFormat, value: Decimal) {
  const exact = value.toString()
  const places = format.resolvedOptions().maximumFractionDigits ?? 20
  // Preserve line factors beyond Intl's configured precision.
  if (value.decimalPlaces() > places || !Number.isFinite(value.toNumber()))
    return exact

  return (format.format as (amount: string | number) => string)(exact)
}

export function formatInvoiceAmounts(
  lines: readonly InvoiceLine[],
  taxRate: Decimal,
  currency: string,
  lang: string,
  showTaxRate: boolean
): Pick<DocumentPreview, "lines" | "amounts" | "taxPercent"> {
  const places =
    new Intl.NumberFormat(lang, {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits ?? 2
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  })
  const unitMoney = new Intl.NumberFormat(lang, {
    minimumFractionDigits: places,
    maximumFractionDigits: 20,
  })
  const quantity = new Intl.NumberFormat(lang, { maximumFractionDigits: 20 })
  const totals = totalLines(lines, taxRate, places)

  return {
    taxPercent:
      showTaxRate && taxRate.gt(0)
        ? new Intl.NumberFormat(lang, { style: "percent" })
            .formatToParts(0)
            .map((part) =>
              part.type === "integer"
                ? formatExact(quantity, taxRate)
                : part.value
            )
            .join("")
        : undefined,
    lines: totals.lines.map((line) => ({
      id: line.id,
      description: line.description,
      quantity: formatExact(quantity, line.quantity),
      unitPrice: formatExact(unitMoney, line.unitPrice),
      amount: formatExact(money, line.amount),
    })),
    amounts: {
      subtotal: formatExact(money, totals.subtotal),
      tax: formatExact(money, totals.tax),
      total: formatExact(money, totals.total),
    },
  }
}

export function DocumentPaper({
  messages,
  preview,
}: {
  messages: Messages
  preview: DocumentPreview
}) {
  const invoice = preview.mode === "invoice"
  return (
    <div className="invoice-paper grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-6">
      <header className="invoice-heading border-b pb-4">
        <p className="font-heading text-2xl font-semibold">
          {messages[preview.mode]}
        </p>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">{messages.number}</dt>
            <dd className="[overflow-wrap:anywhere]">
              <bdi>{preview.number || "—"}</bdi>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{messages.currency}</dt>
            <dd>
              <bdi>{preview.currency || "—"}</bdi>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">
              {invoice ? messages.issueDate : messages.paymentDate}
            </dt>
            <dd>
              <bdi>{preview.date || "—"}</bdi>
            </dd>
          </div>
          {preview.detail && (
            <div>
              <dt className="text-muted-foreground">
                {invoice ? messages.dueDate : messages.paymentMethod}
              </dt>
              <dd className="[overflow-wrap:anywhere]">
                <bdi>{preview.detail}</bdi>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <dl className="invoice-parties grid grid-cols-2 gap-3 text-sm">
        <div className="min-w-0">
          <dt className="font-medium">{messages.seller}</dt>
          <dd
            dir="auto"
            className="mt-1 [overflow-wrap:anywhere] whitespace-pre-wrap"
          >
            {preview.seller || "—"}
          </dd>
        </div>
        {(invoice || preview.customer) && (
          <div className="min-w-0">
            <dt className="font-medium">{messages.customer}</dt>
            <dd
              dir="auto"
              className="mt-1 [overflow-wrap:anywhere] whitespace-pre-wrap"
            >
              {preview.customer || "—"}
            </dd>
          </div>
        )}
        {preview.destination && (
          <div className="col-span-full">
            <dt className="font-medium">{preview.destination.label}</dt>
            <dd
              dir="auto"
              className="mt-1 [overflow-wrap:anywhere] whitespace-pre-wrap"
            >
              {preview.destination.value}
            </dd>
          </div>
        )}
      </dl>

      <table className="invoice-lines w-full table-fixed text-sm [overflow-wrap:anywhere]">
        <thead>
          <tr className="border-b text-start text-muted-foreground">
            <th scope="col" className="w-2/5 pe-1 pb-2 text-start font-medium">
              {messages.description}
            </th>
            <th scope="col" className="w-[14%] pe-1 pb-2 text-end font-medium">
              {messages.quantity}
            </th>
            <th scope="col" className="w-[23%] pe-1 pb-2 text-end font-medium">
              {messages.unitPrice}
            </th>
            <th scope="col" className="w-[23%] pb-2 text-end font-medium">
              {messages.lineTotal}
            </th>
          </tr>
        </thead>
        <tbody>
          {preview.lines.length > 0 ? (
            preview.lines.map((line) => (
              <tr key={line.id} className="border-b align-top">
                <td className="py-2 pe-1" dir="auto">
                  {line.description}
                </td>
                <td
                  className="py-2 pe-1 text-end tabular-nums"
                  data-label={messages.quantity}
                >
                  <bdi>{line.quantity}</bdi>
                </td>
                <td
                  className="py-2 pe-1 text-end tabular-nums"
                  data-label={messages.unitPrice}
                >
                  <bdi>{line.unitPrice}</bdi>
                </td>
                <td
                  className="py-2 text-end tabular-nums"
                  data-label={messages.lineTotal}
                >
                  <bdi>{line.amount}</bdi>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="py-2 text-muted-foreground" colSpan={4}>
                —
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <dl className="invoice-totals ms-auto grid w-full max-w-72 gap-2 text-sm">
        {[
          { label: messages.subtotal, amount: preview.amounts?.subtotal },
          {
            label: messages.tax,
            rate: preview.taxPercent,
            amount: preview.amounts?.tax,
          },
          {
            label: invoice ? messages.amountDue : messages.amountPaid,
            amount: preview.amounts?.total,
          },
        ].map(({ label, amount, rate }) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-3 last:border-t last:pt-2 last:font-semibold"
          >
            <dt>
              {label}
              {rate && (
                <>
                  {" "}
                  <bdi dir="ltr">({rate})</bdi>
                </>
              )}
            </dt>
            <dd className="max-w-[60%] shrink-0 text-end [overflow-wrap:anywhere]">
              <bdi>{amount ?? "—"}</bdi>
            </dd>
          </div>
        ))}
      </dl>
      {preview.notes && (
        <div className="text-sm">
          <p className="font-medium">{messages.notesHeading}</p>
          <p
            dir="auto"
            className="mt-1 [overflow-wrap:anywhere] whitespace-pre-wrap"
          >
            {preview.notes}
          </p>
        </div>
      )}
    </div>
  )
}
