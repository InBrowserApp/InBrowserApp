import { useEffect, useState, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, fields, outputs, type Purchase } from "./core/stock"
import type english from "./messages/en.json"

export type Messages = typeof english
const sample = [
  { id: 0, shares: "10", price: "50", fee: "1" },
  { id: 1, shares: "15", price: "40", fee: "1" },
]
const sampleSale = { sell: "48", sellFee: "3" }
const blank = { shares: "", price: "", fee: "" }
const columns =
  "grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.85fr)_2.5rem] items-center gap-1.5 sm:gap-2"

export default function StockProfitCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const next = useRef(2)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [rows, setRows] = useState(sample)
  const [sale, setSale] = useState(sampleSale)
  const empty =
    rows.every((row) => fields.every((k) => !row[k])) &&
    !sale.sell &&
    !sale.sellFee
  const { invalid, missing, result } = calculate(rows, sale, lang)
  const keys = outputs.filter((k) => result[k])
  const copy = keys.map((k) => m[k] + " " + result[k]).join("\n")
  function focus(rowId: number) {
    requestAnimationFrame(() => document.getElementById(id + rowId)?.focus())
  }
  function errors(key: string) {
    return {
      "aria-invalid": invalid.has(key) || missing.has(key),
      "aria-describedby": invalid.has(key)
        ? id + "invalid"
        : missing.has(key)
          ? id + "missing"
          : undefined,
    }
  }
  function update(index: number, field: keyof Purchase, value: string) {
    setRows(
      rows.map((row, i) => (index === i ? { ...row, [field]: value } : row))
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.buys}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setRows(
                empty
                  ? sample
                  : [
                      { id: 0, ...blank },
                      { id: 1, ...blank },
                    ]
              )
              setSale(empty ? sampleSale : { sell: "", sellFee: "" })
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className={columns + " text-sm font-medium"}>
          {fields.map((k) => (
            <span key={k}>{m[k]}</span>
          ))}
        </div>
        {rows.map((row, i) => {
          const number = (i + 1).toLocaleString(lang)
          return (
            <div key={row.id} className={columns}>
              {fields.map((k) => (
                <Input
                  key={k}
                  id={k === "shares" ? id + row.id : undefined}
                  aria-label={m.buy.replace("{number}", number) + " · " + m[k]}
                  {...errors(k + i)}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  value={row[k]}
                  className="h-11 min-w-0 px-2 tabular-nums md:text-base"
                  onChange={(e) => update(i, k, e.target.value)}
                />
              ))}
              <Button
                size="icon"
                variant="ghost"
                disabled={rows.length === 1}
                aria-label={m.remove.replace("{number}", number)}
                className="size-10 text-muted-foreground"
                onClick={() => {
                  const remaining = rows.filter((other) => other !== row)
                  setRows(remaining)
                  focus((remaining[i] ?? remaining[i - 1]!).id)
                }}
              >
                <Trash2 />
              </Button>
            </div>
          )
        })}
        <Button
          variant="outline"
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => {
            const row = { id: next.current++, ...blank }
            setRows([...rows, row])
            focus(row.id)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        {missing.size > 0 && (
          <p
            id={id + "missing"}
            role="status"
            className="text-sm text-muted-foreground"
          >
            {m.missing}
          </p>
        )}
        <h2 className="mt-1 border-t pt-4 font-semibold">{m.sale}</h2>
        <div className="grid grid-cols-2 items-end gap-3">
          {(["sell", "sellFee"] as const).map((k) => (
            <label key={k} className="grid gap-2 text-sm font-medium">
              {m[k]}
              <Input
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                className="h-11 min-w-0 font-normal tabular-nums md:text-base"
                value={sale[k]}
                {...errors(k)}
                onChange={(e) => setSale({ ...sale, [k]: e.target.value })}
              />
            </label>
          ))}
        </div>
        {invalid.size > 0 && (
          <p
            role="alert"
            id={id + "invalid"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-2 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">
            {result.profit ? m.profit : m.average}
          </h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-2">
          <bdi
            dir="ltr"
            className="justify-self-start text-3xl font-semibold tabular-nums"
          >
            {result.profit ?? result.average ?? "—"}
          </bdi>
          {!result.profit && !invalid.size && !missing.size && (
            <p className="text-sm text-muted-foreground">
              {result.average ? m.needPrice : m.empty}
            </p>
          )}
          <dl className="divide-y">
            {keys
              .filter((k) => k !== (result.profit ? "profit" : "average"))
              .map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <dt className="text-muted-foreground">{m[k]}</dt>
                  <dd dir="ltr" className="font-semibold tabular-nums">
                    {result[k]}
                  </dd>
                </div>
              ))}
          </dl>
        </div>
      </section>
    </div>
  )
}
