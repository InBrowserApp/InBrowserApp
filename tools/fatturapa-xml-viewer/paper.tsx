import type { Invoice, InvoiceFile, Party } from "./core/invoice"
import type { Messages } from "./types"

function Fields({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="grid gap-2 sm:grid-cols-2">
      {rows
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-sm font-medium wrap-anywhere">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
    </dl>
  )
}

function PartyDetails({
  title,
  party,
  messages: m,
}: {
  title: string
  party: Party
  messages: Messages
}) {
  return (
    <section className="min-w-0 rounded-lg border bg-muted/25 p-3">
      <h3 className="mb-2 text-xs font-medium text-muted-foreground">
        {title}
      </h3>
      <p className="font-semibold wrap-anywhere">
        <bdi>{party.name || "—"}</bdi>
      </p>
      {party.address.map((line, index) => (
        <p className="text-sm wrap-anywhere" key={index}>
          <bdi>{line}</bdi>
        </p>
      ))}
      {(party.vatId || party.taxCode) && (
        <div className="mt-2">
          <Fields
            rows={[
              [m.vatId, party.vatId],
              [m.taxCode, party.taxCode],
            ]}
          />
        </div>
      )}
    </section>
  )
}

function Table({
  title,
  headings,
  rows,
}: {
  title: string
  headings: string[]
  rows: string[][]
}) {
  return (
    <section className="min-w-0">
      <h3 className="mb-2 font-semibold">{title}</h3>
      <div
        className="fatturapa-table min-w-0 overflow-x-auto rounded-lg border"
        role="region"
        aria-label={title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Make the horizontal scroll region keyboard-accessible.
        tabIndex={0}
      >
        <table className="w-full text-start text-sm">
          <thead>
            <tr className="bg-muted/50">
              {headings.map((heading, index) => (
                <th
                  key={index}
                  scope="col"
                  className="px-2 py-2 text-start font-medium sm:px-3"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t align-top">
                {row.map((value, column) => (
                  <td
                    key={column}
                    className="max-w-80 px-2 py-2 wrap-break-word whitespace-pre-wrap sm:px-3"
                  >
                    {value ? (
                      <bdi>{value}</bdi>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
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

function formatDate(value: string, formatter: Intl.DateTimeFormat) {
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
    ? value
    : formatter.format(date)
}

const percent = (value: string) => (value ? `${value}%` : "")

export function InvoicePaper({
  file,
  invoice,
  lang,
  messages: m,
}: {
  file: InvoiceFile
  invoice: Invoice
  lang: string
  messages: Messages
}) {
  const heading =
    invoice.type === "TD04"
      ? m.creditNote
      : invoice.type === "TD05"
        ? m.debitNote
        : m.invoice
  const vatTreatment = new Map([
    ["I", m.vatImmediate],
    ["D", m.vatDeferred],
    ["S", m.vatSplit],
  ])
  const paymentMethods = new Map([
    ["MP01", m.cash],
    ["MP05", m.bankTransfer],
    ["MP08", m.card],
  ])
  const date = new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
    timeZone: "UTC",
  })
  const amount = (value: string) =>
    value ? [value, invoice.currency].filter(Boolean).join(" ") : ""

  return (
    <article className="fatturapa-paper grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-6">
      <div className="fatturapa-heading grid gap-2">
        <h2 className="font-heading text-2xl font-semibold wrap-anywhere">
          {heading} <bdi>{invoice.number}</bdi>
        </h2>
        <Fields
          rows={[
            [m.date, formatDate(invoice.date, date)],
            [m.type, invoice.type],
            [m.currency, invoice.currency],
          ]}
        />
      </div>
      <div className="fatturapa-parties grid min-w-0 gap-3 sm:grid-cols-2">
        <PartyDetails title={m.supplier} party={file.supplier} messages={m} />
        <PartyDetails title={m.customer} party={file.customer} messages={m} />
      </div>
      {invoice.lines.length > 0 && (
        <Table
          title={m.items}
          headings={[m.description, m.quantity, m.unitPrice, m.vat, m.amount]}
          rows={invoice.lines.map((line) => [
            [line.number, line.description].filter(Boolean).join(" · "),
            [line.quantity, line.unit].filter(Boolean).join(" "),
            line.unitPrice,
            [percent(line.vatRate), line.taxCategory]
              .filter(Boolean)
              .join(" · "),
            line.amount,
          ])}
        />
      )}
      {invoice.vat.length > 0 && (
        <Table
          title={m.vatSummary}
          headings={[m.vat, m.taxCategory, m.taxable, m.tax]}
          rows={invoice.vat.map(({ rate, category, timing, taxable, tax }) => [
            percent(rate),
            [category, vatTreatment.get(timing) ?? timing]
              .filter(Boolean)
              .join(" · "),
            taxable,
            tax,
          ])}
        />
      )}
      <div className="fatturapa-total flex min-w-0 flex-wrap items-baseline justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2">
        {invoice.total ? (
          <>
            <span className="font-medium">{m.total}</span>
            <bdi className="text-lg font-semibold wrap-anywhere tabular-nums">
              {amount(invoice.total)}
            </bdi>
          </>
        ) : (
          <span className="text-sm text-muted-foreground">
            {m.totalMissing}
          </span>
        )}
      </div>
      {invoice.payments.length > 0 && (
        <section className="grid gap-2">
          <h3 className="font-semibold">{m.payment}</h3>
          {invoice.payments.map((payment, index) => (
            <div
              key={index}
              className="fatturapa-payment rounded-lg border p-3"
            >
              <Fields
                rows={[
                  [m.amount, amount(payment.amount)],
                  [m.due, formatDate(payment.due, date)],
                  [
                    m.method,
                    paymentMethods.get(payment.method) ?? payment.method,
                  ],
                  [m.payee, payment.payee],
                  ["IBAN", payment.iban],
                ]}
              />
            </div>
          ))}
        </section>
      )}
      {invoice.notes.length > 0 && (
        <section>
          <h3 className="mb-2 font-semibold">{m.notes}</h3>
          {invoice.notes.map((note, index) => (
            <p
              key={index}
              dir="auto"
              className="text-sm wrap-anywhere whitespace-pre-wrap"
            >
              {note}
            </p>
          ))}
        </section>
      )}
    </article>
  )
}
