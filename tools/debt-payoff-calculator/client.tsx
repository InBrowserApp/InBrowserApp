/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { Results } from "./results"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { compare, fields, parse, read, type Row } from "./core/debts"
import type english from "./messages/en.json"
export type Messages = typeof english
const example: Row[] = [
  { name: "", balance: "1000", rate: "6", minimum: "50" },
  { name: "", balance: "3000", rate: "18", minimum: "100" },
]
const blank: Row = { name: "", balance: "", rate: "", minimum: "" }
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function DebtPayoffCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [rows, setRows] = useState(example)
  const [extra, setExtra] = useState("150")
  const empty =
    !extra && rows.every((row) => Object.values(row).every((v) => !v))
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: bigint) => currency.format(`${n}e-2` as `${number}`)
  const number = new Intl.NumberFormat(lang)
  const labels = rows.map((_, i) =>
    m.debt.replace("{number}", number.format(i + 1))
  )
  const names = rows.map(({ name }, i) => ({
    label: labels[i]!,
    name: name.trim(),
  }))
  const checked = rows.map((r) => read(r, lang))
  const debts = checked.flatMap((r) => (r.debt ? [r.debt] : []))
  const addition = parse(extra, "extra", lang)
  const result =
    debts.length === rows.length && typeof addition === "bigint"
      ? compare(debts, addition)
      : null
  function focus(index: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + index + "balance")?.focus()
    )
  }
  function update(i: number, key: keyof Row, value: string) {
    setRows(rows.map((r, j) => (j === i ? { ...r, [key]: value } : r)))
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.debts}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setRows(empty ? example : [blank, blank])
              setExtra(empty ? "150" : "")
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {rows.map((row, i) => (
          <div
            key={i}
            role="group"
            aria-label={labels[i]}
            className="grid min-w-0 gap-3 border-t pt-4"
          >
            <div className="flex items-center gap-2">
              <span className="max-w-1/3 text-sm font-semibold">
                {labels[i]}
              </span>
              <Input
                className="h-10 flex-1"
                dir="auto"
                aria-label={labels[i] + " · " + m.name}
                autoComplete="off"
                maxLength={40}
                placeholder={m.name}
                value={row.name}
                onChange={(e) =>
                  update(
                    i,
                    "name",
                    e.target.value.replace(/\p{Bidi_Control}/gu, "")
                  )
                }
              />
              {rows.length > 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={m.remove + " · " + labels[i]}
                  onClick={() => {
                    setRows(rows.filter((_, j) => j !== i))
                    focus(Math.min(i, rows.length - 2))
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
            <div className="grid min-w-0 grid-cols-2 items-end gap-3 min-[460px]:grid-cols-3">
              {fields.map((k) => {
                const error = checked[i]!.errors[k]
                const inputId = id + i + k
                return (
                  <label
                    key={k}
                    className={
                      "grid min-w-0 gap-1.5 text-sm font-medium " +
                      (k === "balance"
                        ? "col-span-2 min-[460px]:col-span-1"
                        : "")
                    }
                  >
                    {m[k]}
                    <Input
                      id={inputId}
                      aria-label={labels[i] + " · " + m[k]}
                      className="h-11 tabular-nums md:text-base"
                      dir="ltr"
                      inputMode="decimal"
                      autoComplete="off"
                      value={row[k]}
                      aria-invalid={!!error}
                      aria-describedby={error ? inputId + "error" : undefined}
                      onChange={(e) => update(i, k, e.target.value)}
                    />
                  </label>
                )
              })}
            </div>
            {fields.map((k) => {
              const error = checked[i]!.errors[k]
              return (
                error && (
                  <p
                    key={k}
                    role="alert"
                    id={id + i + k + "error"}
                    className="text-sm text-destructive"
                  >
                    {m[k]} —{" "}
                    {typeof error === "bigint"
                      ? m.low.replace("{amount}", money(error))
                      : m[error]}
                  </p>
                )
              )
            })}
          </div>
        ))}
        <Button
          disabled={rows.length >= 10}
          className={action}
          variant="outline"
          onClick={() => {
            setRows([...rows, blank])
            focus(rows.length)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        <label className="grid gap-2 text-sm font-medium">
          {m.extra}
          <Input
            className="h-11 md:text-base"
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={extra}
            aria-invalid={typeof addition === "string"}
            aria-describedby={
              typeof addition === "string" ? id + "extraerror" : undefined
            }
            onChange={(e) => setExtra(e.target.value)}
          />
        </label>
        {typeof addition === "string" && (
          <p
            id={id + "extraerror"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[addition]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <Results
        result={result}
        m={m}
        names={names}
        invalid={
          typeof addition === "string" ||
          checked.some((r) => Object.keys(r.errors).length > 0)
        }
        number={number}
        money={money}
        ready={ready}
      />
    </div>
  )
}
