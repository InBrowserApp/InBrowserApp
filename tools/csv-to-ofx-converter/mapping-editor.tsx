import { useMemo, useState } from "react"
import { ArrowLeftRight, ChevronDown } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./copy"
import { parseAmount } from "./core/amount"
import type { DateOrder, Decimal, Mapping, tableFor } from "./core/data"
import { detectDateOrder } from "./core/date"
import { writeOfx } from "./core/ofx"
import type { Account } from "./core/ofx"
import { convertRows, hasMapping } from "./core/transactions"
import { ColumnSelect, Field, OptionalInput, Select } from "./fields"
import { Preview, type StatementAdapter } from "./preview"

const currencies = new Set(Intl.supportedValuesOf("currency"))

export type Settings = Omit<Account, "balance"> & { balance: string }

export function MappingEditor({
  name,
  date1904,
  header,
  table,
  lang,
  m,
  settings,
  setSettings,
  adapter,
}: {
  lang: string
  m: Messages
  name: string
  date1904?: boolean
  header: number
  table: ReturnType<typeof tableFor>
  adapter?: StatementAdapter
  settings: Settings
  setSettings: (settings: Settings) => void
}) {
  const [mapping, setMapping] = useState(table.mapping)
  const [dateOrder, setDateOrder] = useState<DateOrder | null>(null)
  const [decimal, setDecimal] = useState<Decimal>("auto")
  const [reverse, setReverse] = useState(false)
  const order = useMemo(
    () =>
      dateOrder ??
      detectDateOrder(
        table.entries.map((row) => row?.[mapping.date]),
        lang
      ),
    [dateOrder, table, mapping.date, lang]
  )
  const ready = hasMapping(mapping)
  const result = useMemo(
    () =>
      ready
        ? convertRows(table.entries, mapping, {
            header,
            order,
            decimal,
            reverse,
            date1904,
          })
        : null,
    [ready, table, mapping, header, order, decimal, reverse, date1904]
  )
  const currency = settings.currency.trim().toUpperCase()
  const validCurrency = currencies.has(currency)
  const balanceValue = settings.balance.trim()
  const balance = balanceValue
    ? parseAmount(balanceValue, decimal, result?.decimalHint)
    : null
  const invalidBalance = Boolean(balanceValue) && balance === null
  const accountError = !validCurrency
    ? m.invalidCurrency
    : invalidBalance
      ? m.invalidBalance
      : ""
  const column = (key: keyof Omit<Mapping, "layout">, optional = false) => (
    <ColumnSelect
      label={m[key]}
      headers={table.headers}
      placeholder={optional ? m.none : m.select}
      value={mapping[key]}
      onChange={(index) => setMapping({ ...mapping, [key]: index })}
    />
  )
  const update = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setSettings({ ...settings, [key]: value })

  return (
    <div className="grid min-w-0 xl:grid-cols-[minmax(16rem,1fr)_minmax(0,1.85fr)]">
      <section
        className="min-w-0 space-y-4 border-b p-4 sm:p-5 xl:border-e xl:border-b-0"
        aria-label={m.map}
      >
        <div>
          <h2 className="flex items-center gap-2 font-heading text-lg font-semibold">
            <ArrowLeftRight
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            {m.map}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{m.mapHint}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <div className="grid grid-cols-2 gap-3 sm:col-span-2 xl:col-span-1">
            {column("date")}
            {column("description", true)}
          </div>
          <Field label={m.amountLayout}>
            <Select
              value={mapping.layout}
              onChange={(event) =>
                setMapping({
                  ...mapping,
                  layout: event.target.value as Mapping["layout"],
                })
              }
            >
              <option value="signed">{m.signed}</option>
              <option value="split">{m.split}</option>
            </Select>
          </Field>
          {mapping.layout === "signed" ? (
            column("amount")
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:col-span-2 xl:col-span-1">
              {column("out", !adapter)}
              {column("in", !adapter)}
            </div>
          )}
          <Field label={m.dateOrder}>
            <Select
              value={order}
              onChange={(event) =>
                setDateOrder(event.target.value as DateOrder)
              }
            >
              <option value="day">{m.dayFirst}</option>
              <option value="month">{m.monthFirst}</option>
            </Select>
          </Field>
          <Field label={m.decimal}>
            <Select
              value={decimal}
              onChange={(event) => setDecimal(event.target.value as Decimal)}
            >
              <option value="auto">{m.auto}</option>
              <option value="dot">{m.dot}</option>
              <option value="comma">{m.comma}</option>
            </Select>
          </Field>
          {mapping.layout === "signed" && (
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={reverse}
                onChange={(event) => setReverse(event.target.checked)}
                className="size-4 shrink-0 accent-primary"
              />
              {m.flip}
            </label>
          )}
          {!adapter && (
            <OptionalInput
              label={m.currency}
              value={settings.currency}
              maxLength={3}
              onChange={(event) =>
                update("currency", event.target.value.toUpperCase())
              }
              aria-invalid={!validCurrency}
              className="w-24 font-mono uppercase"
            />
          )}
        </div>
        {!adapter && (
          <details className="group border-t pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {m.account}
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 group-open:rotate-180"
              />
            </summary>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <Field label={m.accountType}>
                <Select
                  value={settings.type}
                  onChange={(event) =>
                    update("type", event.target.value as Account["type"])
                  }
                >
                  <option value="checking">{m.checking}</option>
                  <option value="savings">{m.savings}</option>
                  <option value="card">{m.card}</option>
                </Select>
              </Field>
              <OptionalInput
                label={m.accountId}
                value={settings.id}
                maxLength={22}
                placeholder={m.optional}
                onChange={(event) => update("id", event.target.value)}
              />
              {settings.type !== "card" && (
                <OptionalInput
                  label={m.bankId}
                  value={settings.bank}
                  maxLength={9}
                  placeholder={m.optional}
                  onChange={(event) => update("bank", event.target.value)}
                />
              )}
              <OptionalInput
                label={m.balance}
                value={settings.balance}
                placeholder={m.optional}
                onChange={(event) => update("balance", event.target.value)}
                aria-invalid={invalidBalance}
              />
            </div>
          </details>
        )}
        {!adapter && accountError && (
          <p role="status" className="text-sm text-destructive">
            {accountError}
          </p>
        )}
      </section>
      {adapter ? (
        adapter.render({ name, header, table, mapping, result })
      ) : (
        <Preview
          m={m}
          lang={lang}
          result={result}
          currency={validCurrency ? currency : ""}
          blocked={Boolean(accountError)}
          download={() => {
            if (!result?.transactions.length || accountError) return
            const ofx = writeOfx(result.transactions, {
              ...settings,
              currency,
              balance,
            })
            downloadBlob(
              new Blob([ofx], { type: "application/x-ofx; charset=utf-8" }),
              name.replace(/\.[^.]+$/, "") + ".ofx"
            )
          }}
        />
      )}
    </div>
  )
}
