/// <reference lib="es2023.intl" />
import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, type Holding } from "./rebalance"
import type english from "./messages/en.json"

export type Messages = typeof english

const sample = [
  { id: 0, name: "A", value: "7000", target: "60" },
  { id: 1, name: "B", value: "3000", target: "40" },
]
const blank = { name: "", value: "", target: "" }
const button = "min-h-10 h-auto max-w-full whitespace-normal"

export default function PortfolioRebalancingCalculator({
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
  const [rows, setRows] = useState<Holding[]>(sample)
  const [cash, setCash] = useState("")
  const empty = !cash && rows.every((r) => !r.name && !r.value && !r.target)
  const { invalid, weight, result, error } = calculate(rows, cash, lang)
  const amount = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (cents: bigint) => amount.format((cents + "e-2") as `${number}`)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  }).format
  const label = (i: number) =>
    m.holding.replace("{number}", (i + 1).toLocaleString(lang))
  const plan = result?.plan.map(({ value, target, goal }, i) => {
    const delta = goal - value
    const action =
      delta === 0n
        ? m.hold
        : (delta < 0n ? m.sell : m.buy) +
          " " +
          money(delta < 0n ? -delta : delta)
    const name =
      rows[i]!.name.replace(/\p{Bidi_Control}/gu, "").trim() || label(i)
    const from = result.current
      ? percent(Number(value) / Number(result.current))
      : "—"
    const to = percent(Number(target) / 10000)
    const roundedMatch =
      from === to && value * 10000n !== result.current * target
    return {
      name,
      transition: (roundedMatch ? "≈" : "") + from + " → " + to,
      goal: money(goal),
      action,
    }
  })
  const totals = result
    ? [
        [m.current, money(result.current)],
        [m.after, money(result.total)],
      ]
    : []
  const copy = plan
    ? [
        ...totals.map(([key, value]) => key + " " + value),
        ...plan.map((item) =>
          [
            item.name,
            // A holding name can set the direction of the whole clipboard line.
            "\u2066" + item.transition + "\u2069",
            m.goal + " " + item.goal,
            item.action,
          ].join(" · ")
        ),
      ].join("\n")
    : ""

  function focus(rowId: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + "name" + rowId)?.focus()
    )
  }
  function update(row: Holding, key: keyof typeof blank, value: string) {
    setRows(rows.map((r) => (r === row ? { ...r, [key]: value } : r)))
  }
  function validation(key: string) {
    return {
      "aria-invalid": invalid.has(key),
      "aria-describedby": invalid.has(key) ? id + "error" : undefined,
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.holdings}</h2>
          <Button
            className={button}
            variant="ghost"
            size="sm"
            onClick={() => {
              setRows(
                empty ? sample : sample.map(({ id }) => ({ id, ...blank }))
              )
              setCash("")
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {rows.map((row, i) => (
          <div
            key={row.id}
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2 border-t pt-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.9fr)_auto]"
          >
            {(["name", "value", "target"] as const).map((key) => (
              <div
                key={key}
                className={
                  "grid min-w-0 gap-1.5 " +
                  (key === "value" ? "" : "col-span-2 sm:col-span-1")
                }
              >
                <Label className="leading-snug" htmlFor={id + key + row.id}>
                  {m[key]}
                </Label>
                <Input
                  id={id + key + row.id}
                  aria-label={label(i) + " · " + m[key]}
                  name={key}
                  required={key !== "name"}
                  dir={key === "name" ? "auto" : "ltr"}
                  className="h-11 min-w-0 px-2 tabular-nums md:text-base"
                  placeholder={key === "name" ? label(i) : undefined}
                  autoComplete="off"
                  inputMode={key === "name" ? "text" : "decimal"}
                  value={row[key]}
                  onChange={(e) => update(row, key, e.target.value)}
                  {...validation(key + row.id)}
                />
              </div>
            ))}
            <Button
              className="col-start-3 row-start-1 size-10 text-muted-foreground sm:col-start-4"
              variant="ghost"
              size="icon"
              aria-label={m.remove.replace(
                "{number}",
                (i + 1).toLocaleString(lang)
              )}
              disabled={rows.length === 2}
              onClick={() => {
                const rest = rows.filter((r) => r !== row)
                setRows(rest)
                focus((rest[i] ?? rest[i - 1]!).id)
              }}
            >
              <Trash2 />
            </Button>
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="outline"
            size="sm"
            className={button}
            onClick={() => {
              const row = { ...blank, id: next.current++ }
              setRows([...rows, row])
              focus(row.id)
            }}
          >
            <Plus />
            {m.add}
          </Button>
          <span className="text-sm">
            {m.weight}{" "}
            <bdi className="font-medium tabular-nums">
              {percent(Number(weight) / 10000)}
            </bdi>
          </span>
        </div>
        <div className="grid min-w-0 gap-1.5 border-t pt-3">
          <Label htmlFor={id + "cash"} className="leading-snug">
            {m.cash}
          </Label>
          <Input
            autoComplete="off"
            id={id + "cash"}
            name="cash"
            dir="ltr"
            inputMode="decimal"
            className="h-11 tabular-nums md:text-base"
            placeholder="0"
            value={cash}
            onChange={(e) => setCash(e.target.value)}
            {...validation("cash")}
          />
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.plan}</h2>
          {plan && (
            <ToolCopyButton
              className={button}
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {plan ? (
            <>
              <dl className="grid gap-2">
                {totals.map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-baseline justify-between gap-x-2"
                  >
                    <dt className="text-sm text-muted-foreground">{key}</dt>
                    <dd className="font-medium">
                      <bdi>{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {plan.map((item, i) => (
                <div
                  key={rows[i]!.id}
                  className="grid min-w-0 gap-1.5 border-t pt-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <bdi className="font-medium">{item.name}</bdi>
                    <strong className="text-lg">{item.action}</strong>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-muted-foreground">
                    <span dir="ltr">{item.transition}</span>
                    <span>
                      {m.goal} <bdi>{item.goal}</bdi>
                    </span>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <p
              id={id + "error"}
              className={
                error === "missing"
                  ? "text-sm text-muted-foreground"
                  : "text-sm text-destructive"
              }
            >
              {m[error!]}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
