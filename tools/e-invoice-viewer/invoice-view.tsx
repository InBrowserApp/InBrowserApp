import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { ReactNode } from "react"
import { Building2, ContactRound, ReceiptText } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { invoiceFormatters } from "./format"
import type { Invoice, Party } from "./core/model"
import type English from "./messages/en.json"

type Row = readonly [label: string, value: string]
function CopyField({
  label,
  value,
  messages,
}: {
  label: string
  value: string
  messages: typeof English
}) {
  return (
    <ToolCopyButton
      value={value}
      size="icon-sm"
      ariaLabel={`${messages.copyText} · ${label}`}
      copyLabel={messages.copyText}
      copiedLabel={messages.copiedText}
      failedLabel={messages.copyTextFailed}
    />
  )
}

type Format = ReturnType<typeof invoiceFormatters>

function Details({ rows, className }: { rows: Row[]; className?: string }) {
  return (
    <dl className={cn("space-y-2 text-sm", className)}>
      {rows
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label} className="flex justify-between gap-x-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="min-w-0 text-end font-medium wrap-anywhere tabular-nums">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
    </dl>
  )
}

function PartyDetails({
  party,
  title,
  vatLabel,
  icon: Icon,
}: {
  party: Party
  title: string
  vatLabel: string
  icon: typeof Building2
}) {
  return (
    <section className="min-w-0 space-y-2 rounded-lg border bg-card p-4">
      <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        {title}
      </h3>
      {party.name && (
        <p dir="auto" className="font-semibold wrap-anywhere">
          {party.name}
        </p>
      )}
      <div className="space-y-0.5 text-sm text-muted-foreground">
        {party.address.map((line, index) => (
          <p dir="auto" key={index} className="wrap-anywhere">
            {line}
          </p>
        ))}
        {party.vatId && (
          <p className="wrap-anywhere">
            {vatLabel} <bdi>{party.vatId}</bdi>
          </p>
        )}
      </div>
    </section>
  )
}

function InvoiceTable({
  title,
  labels,
  rows,
}: {
  title: string
  labels: string[]
  rows: ReactNode[][]
}) {
  return (
    <section className="min-w-0 space-y-2">
      <h3 className="font-semibold">{title}</h3>
      <div className="overflow-hidden rounded-lg border">
        <table aria-label={title} className="w-full text-sm">
          <thead className="sr-only md:not-sr-only">
            <tr className="bg-muted/50 text-muted-foreground">
              {labels.map((label, index) => (
                <th
                  key={label}
                  scope="col"
                  className={cn(
                    "px-3 py-2 text-start font-medium",
                    index > 0 && "md:text-end"
                  )}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="grid grid-cols-2 gap-x-3 p-2 md:table-row md:p-0"
              >
                {row.map((cell, index) => (
                  <td
                    key={labels[index]}
                    className={cn(
                      "min-w-0 px-2 py-1.5 align-top wrap-anywhere md:px-3 md:py-3",
                      index === 0
                        ? "col-span-2 font-medium"
                        : "tabular-nums md:text-end"
                    )}
                  >
                    {typeof cell === "string" && (
                      <span
                        aria-hidden="true"
                        className="block text-xs text-muted-foreground md:hidden"
                      >
                        {labels[index]}
                      </span>
                    )}
                    {typeof cell === "string" ? <bdi>{cell || "—"}</bdi> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function lineRows(invoice: Invoice, format: Format) {
  return invoice.lines.map((line) => [
    <div
      key="item"
      className={cn("min-w-0 space-y-0.5", line.depth > 0 && "border-s-2")}
      style={{ paddingInlineStart: Math.min(line.depth, 4) * 12 }}
    >
      <p dir="auto">
        {line.id && (
          <bdi className="me-2 text-xs text-muted-foreground">{line.id}</bdi>
        )}
        <bdi>{line.name}</bdi>
      </p>
      {line.description && line.description !== line.name && (
        <p
          dir="auto"
          className="text-xs font-normal whitespace-pre-wrap text-muted-foreground"
        >
          {line.description}
        </p>
      )}
    </div>,
    format.quantity(line.quantity, line.unit),
    [
      format.amount(line.unitPrice) || "—",
      line.priceQuantity && format.quantity(line.priceQuantity, line.priceUnit),
    ]
      .filter(Boolean)
      .join(" / "),
    format.rate(line.taxRate),
    format.amount(line.amount),
  ])
}

export function InvoiceView({
  invoice,
  pdf,
  lang,
  messages: m,
}: {
  invoice: Invoice
  pdf: boolean
  lang: string
  messages: typeof English
}) {
  const format = invoiceFormatters(lang, invoice.currency)
  const source = pdf ? "ZUGFeRD / Factur-X PDF" : `${invoice.syntax} XML`
  const totals = invoice.totals
  const hasTotals = Object.values(totals).some(Boolean)
  const taxRows = invoice.taxes.map((tax) => [
    tax.category,
    format.rate(tax.rate),
    format.amount(tax.basis),
    format.amount(tax.amount),
  ])
  return (
    <article
      aria-labelledby="e-invoice-heading"
      className="min-w-0 overflow-hidden rounded-xl border bg-card"
    >
      <header className="grid gap-4 border-b bg-muted/35 p-4 sm:grid-cols-2 sm:p-6">
        <div className="min-w-0 space-y-2">
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <ReceiptText aria-hidden="true" className="size-4 shrink-0" />
            {invoice.creditNote ? m.creditNote : m.invoice}
          </p>
          <h2
            id="e-invoice-heading"
            className="text-xl font-semibold wrap-anywhere sm:text-2xl"
          >
            <span className="sr-only">{m.invoiceNumber} </span>
            <bdi>{invoice.number}</bdi>
            {invoice.number && (
              <span className="ms-2 inline-flex align-middle">
                <CopyField
                  label={m.invoiceNumber}
                  value={invoice.number}
                  messages={m}
                />
              </span>
            )}
          </h2>
          <p className="text-xs text-muted-foreground">
            <bdi>{[source, invoice.currency].filter(Boolean).join(" · ")}</bdi>
          </p>
        </div>
        <Details
          className="self-center"
          rows={[
            [m.issueDate, format.date(invoice.issueDate)],
            [m.dueDate, format.date(invoice.dueDate)],
            [m.buyerReference, invoice.buyerReference],
          ]}
        />
        {invoice.paymentReference && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">{m.paymentReference}</span>
            <bdi className="wrap-anywhere">{invoice.paymentReference}</bdi>
            <CopyField
              label={m.paymentReference}
              value={invoice.paymentReference}
              messages={m}
            />
          </div>
        )}
      </header>
      <div className="space-y-6 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { party: invoice.seller, title: m.seller, icon: Building2 },
            { party: invoice.buyer, title: m.buyer, icon: ContactRound },
          ].map((props) => (
            <PartyDetails key={props.title} {...props} vatLabel={m.vatId} />
          ))}
        </div>
        {invoice.lines.length > 0 && (
          <InvoiceTable
            title={m.lineItems}
            labels={[m.item, m.quantity, m.unitPrice, m.taxRate, m.lineAmount]}
            rows={lineRows(invoice, format)}
          />
        )}
        {(taxRows.length > 0 || hasTotals) && (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
            {taxRows.length > 0 && (
              <InvoiceTable
                title={m.vatBreakdown}
                labels={[
                  m.taxCategory,
                  m.taxRate,
                  m.taxableAmount,
                  m.vatAmount,
                ]}
                rows={taxRows}
              />
            )}
            {hasTotals && (
              <section
                className={cn(
                  "space-y-3 rounded-lg border bg-muted/35 p-4",
                  !taxRows.length && "lg:col-start-2"
                )}
              >
                <h3 className="font-semibold">{m.totals}</h3>
                <Details
                  rows={[
                    [m.netTotal, format.amount(totals.netTotal)],
                    [m.vatAmount, format.amount(totals.vatAmount)],
                    [m.grossTotal, format.amount(totals.grossTotal)],
                    [m.paidAmount, format.amount(totals.paidAmount)],
                    [m.roundingAmount, format.amount(totals.roundingAmount)],
                  ]}
                />
                {totals.amountDue && (
                  <dl className="border-t pt-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <dt className="text-sm font-semibold">{m.amountDue}</dt>
                      <dd className="text-xl font-semibold wrap-anywhere tabular-nums">
                        <bdi>{format.amount(totals.amountDue)}</bdi>
                        <span className="ms-2 inline-flex align-middle">
                          <CopyField
                            label={m.amountDue}
                            value={format.amount(totals.amountDue)}
                            messages={m}
                          />
                        </span>
                      </dd>
                    </div>
                  </dl>
                )}
              </section>
            )}
          </div>
        )}
        {(
          [
            [m.paymentTerms, invoice.paymentTerms],
            [m.notes, invoice.notes],
          ] as const
        )
          .filter(([, values]) => values.length > 0)
          .map(([label, values]) => (
            <section key={label} className="space-y-2">
              <h3 className="font-semibold">{label}</h3>
              {values.map((value, index) => (
                <p
                  dir="auto"
                  key={index}
                  className="text-sm wrap-anywhere whitespace-pre-wrap text-muted-foreground"
                >
                  {value}
                </p>
              ))}
            </section>
          ))}
      </div>
    </article>
  )
}
