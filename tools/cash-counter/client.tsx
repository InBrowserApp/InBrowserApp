import { useId, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser, Undo2 } from "@workspace/ui/icons"
import {
  calculate,
  maxQuantity,
  currencies,
  defaults,
  type Currency,
  type Count,
} from "./core/money"
import type english from "./messages/en.json"

export type Messages = typeof english
const columns =
  "grid grid-cols-[minmax(0,1fr)_minmax(4.6rem,1fr)_minmax(0,1.35fr)] items-center gap-x-2 text-sm"
const options = Object.keys(currencies) as Currency[]

export default function CashCounter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [code, setCode] = useState<Currency>(defaults[lang]!)
  const [counts, setCounts] = useState<
    Partial<Record<Currency, { input: Count; undo?: Count }>>
  >({})
  const { input = {}, undo } = counts[code] ?? {}
  function save(input: Count, undo?: Count) {
    setCounts({ ...counts, [code]: { input, undo } })
  }
  const change = (key: string, value: string) =>
    save({ ...input, [key]: value })
  const { digits, scale, groups, total, expected, difference } = calculate(
    code,
    input,
    lang
  )
  const labels = new Intl.DisplayNames(lang, { type: "currency" })
  const number = new Intl.NumberFormat(lang, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  const money = (amount: number | null) =>
    amount === null ? "—" : number.format(amount / scale)
  const face = new Intl.NumberFormat(lang).format
  const balance =
    difference === undefined
      ? ""
      : difference === 0
        ? m.match
        : (difference < 0 ? m.short : m.over) +
          " " +
          money(Math.abs(difference))
  const breakdown = groups.flatMap((g) =>
    g.rows
      .filter((r) => r.raw.trim() && r.quantity !== null)
      .map(
        (r) =>
          m[g.kind] +
          " " +
          face(r.face) +
          " × " +
          face(r.quantity!) +
          " = " +
          money(r.amount)
      )
  )
  const copy =
    total === null || expected === null || !breakdown.length
      ? ""
      : [
          code,
          ...breakdown,
          m.total + " " + money(total),
          ...(expected === undefined
            ? []
            : [m.expected + " " + money(expected), balance]),
        ].join("\n")
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] tabular-nums"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 items-start gap-4 sm:grid-cols-3">
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.currency}
            <select
              value={code}
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
              onChange={(e) => setCode(e.target.value as Currency)}
            >
              {options.map((c) => (
                <option key={c} value={c}>
                  {c} · {labels.of(c)}
                </option>
              ))}
            </select>
          </label>
          <div className="grid min-w-0 gap-1.5">
            <label className="text-sm font-medium" htmlFor={id}>
              {m.expected}
            </label>
            <Input
              id={id}
              className="h-11 md:text-base"
              inputMode={digits ? "decimal" : "numeric"}
              autoComplete="off"
              placeholder={money(0)}
              value={input.expected ?? ""}
              onChange={(e) => change("expected", e.target.value)}
              aria-invalid={expected === null}
              aria-describedby={expected === null ? id + "err" : undefined}
            />
            {expected === null && (
              <p
                role="alert"
                id={id + "err"}
                className="text-sm text-destructive"
              >
                {m.amountError.replace("{digits}", face(digits))}
              </p>
            )}
          </div>
          <div aria-live="polite" className="grid min-w-0 gap-1.5 sm:text-end">
            <span className="text-sm font-medium">
              {m.total} · {code}
            </span>
            <span className="text-3xl font-semibold tracking-tight">
              <bdi>{money(total)}</bdi>
            </span>
            {balance && (
              <strong className="text-sm font-medium">{balance}</strong>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 flex-[1_1_18rem] text-sm text-muted-foreground">
            {m.hint}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              disabled={!undo && !Object.values(input).some(Boolean)}
              onClick={() => (undo ? save(undo) : save({}, input))}
            >
              {undo ? <Undo2 /> : <Eraser />}
              {undo ? m.undo : m.clear}
            </Button>
            <ToolCopyButton
              key={copy}
              variant="default"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
        </div>
      </div>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
        {groups.map(
          ({ kind, rows, total: subtotal }) =>
            rows.length > 0 && (
              <section
                key={kind}
                className="grid min-w-0 gap-2 rounded-xl border bg-card p-4 only:col-span-full sm:p-5"
              >
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-medium">{m[kind]}</h2>
                  <bdi className="text-lg font-semibold">{money(subtotal)}</bdi>
                </div>
                <div
                  className={columns + " border-b pb-2 text-muted-foreground"}
                >
                  <span>{m.value}</span>
                  <span className="text-center">{m.quantity}</span>
                  <span className="text-end">{m.amount}</span>
                </div>
                {rows.map(({ key, face: value, raw, amount }) => (
                  <div key={key} className={columns}>
                    <label htmlFor={id + key} className="font-medium">
                      <bdi>{face(value)}</bdi>
                    </label>
                    <Input
                      id={id + key}
                      aria-label={
                        m[kind] + " " + face(value) + " " + m.quantity
                      }
                      value={raw}
                      placeholder={face(0)}
                      inputMode="numeric"
                      autoComplete="off"
                      className="h-10 px-1 text-center md:text-base"
                      onChange={(e) => change(key, e.target.value)}
                      aria-invalid={amount === null}
                      aria-describedby={
                        amount === null ? id + key + "err" : undefined
                      }
                    />
                    <span className="text-end">
                      <bdi>{money(amount)}</bdi>
                    </span>
                    {amount === null && (
                      <p
                        id={id + key + "err"}
                        role="alert"
                        className="col-span-full mt-1 text-destructive"
                      >
                        {m.countError.replace("{max}", face(maxQuantity))}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )
        )}
      </div>
    </fieldset>
  )
}
