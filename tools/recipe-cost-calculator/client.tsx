import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  BookOpen,
  ChevronDown,
  Eraser,
  Plus,
  Trash2,
} from "@workspace/ui/icons"
import {
  calculate,
  compatible,
  moneyFormatter,
  units,
  type Ingredient,
  type Unit,
} from "./core/cost"
import { blank, example, unitLabel, type Messages } from "./ingredients"
export type { Messages } from "./ingredients"

const inputClass = "h-11 min-w-0 font-normal md:text-base"
export default function RecipeCostCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [rows, setRows] = useState(() => example(m, lang))
  const [servings, setServings] = useState("4")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const next = useRef(4)
  const id = useId()
  const { lines, total, perServing, servingsError } = calculate(
    rows,
    servings,
    lang
  )
  const money = moneyFormatter(lang)
  function focus(rowId: number) {
    requestAnimationFrame(() => document.getElementById(id + rowId)?.focus())
  }
  function update(row: Ingredient, change: Partial<Ingredient>) {
    setRows(rows.map((r) => (r === row ? { ...row, ...change } : r)))
  }
  function nameFor(i: number) {
    return m.name + " " + (i + 1)
  }
  const copy = perServing
    ? [
        ...rows.map((row, i) =>
          [
            row.name.trim() || nameFor(i),
            row.used + " " + unitLabel(m, row.usedUnit),
            money(lines[i]!.cost),
          ].join(" · ")
        ),
        m.total + " · " + money(total),
        m.servings + " · " + servings,
        m.perServing + " · " + money(perServing),
      ].join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 gap-4 text-sm [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <section className="grid min-w-0 items-center gap-4 rounded-xl border bg-card p-4 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr_auto]">
        <div className="grid gap-1.5 font-medium">
          <label htmlFor={id + "portions"}>{m.servings}</label>
          <Input
            id={id + "portions"}
            value={servings}
            className={inputClass}
            dir="ltr"
            inputMode="numeric"
            aria-invalid={servingsError}
            aria-describedby={servingsError ? id + "servings" : undefined}
            onChange={(e) => setServings(e.target.value)}
          />
          {servingsError && (
            <span
              id={id + "servings"}
              role="alert"
              className="text-destructive"
            >
              {m.servingsError}
            </span>
          )}
        </div>
        <dl role="status" className="grid grid-cols-2 gap-3 tabular-nums">
          {[
            [m.total, money(total)],
            [m.perServing, money(perServing)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-muted/60 p-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-xl font-medium sm:text-2xl">
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="justify-self-start sm:col-span-2 lg:col-span-1"
        />
      </section>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-medium">{m.ingredients}</h2>
        <div className="flex flex-wrap gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setRows(example(m, lang))
              setServings("4")
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setRows([blank(1)])
              setServings("1")
              focus(1)
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </div>
      <p className="text-muted-foreground">{m.currency}</p>
      {rows.map((row, i) => {
        const { cost, errors } = lines[i]!
        const prefix = id + row.id
        function field(key: "price" | "size" | "used") {
          const error = errors[key]
          const unitKey = key === "size" ? "sizeUnit" : "usedUnit"
          const options = key === "size" ? units : compatible(row.sizeUnit)
          return (
            <div
              className={
                "row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5 " +
                (key === "price" ? "" : "col-span-2 sm:col-span-1")
              }
            >
              <label htmlFor={prefix + key} className="self-end font-medium">
                {m[key]}
              </label>
              <div className="flex items-start gap-1.5">
                <Input
                  id={prefix + key}
                  dir="ltr"
                  className={inputClass}
                  inputMode={key === "price" ? "decimal" : "text"}
                  value={row[key]}
                  aria-invalid={error}
                  aria-describedby={error ? prefix + key + "error" : undefined}
                  onChange={(e) => update(row, { [key]: e.target.value })}
                />
                {key !== "price" && (
                  <div className="relative flex min-h-11 max-w-[55%] shrink-0 items-center gap-1 rounded-lg border border-input bg-background px-2 focus-within:ring-2 focus-within:ring-ring">
                    <span aria-hidden="true">{unitLabel(m, row[unitKey])}</span>
                    <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                    <select
                      className="absolute inset-0 size-full cursor-pointer text-base opacity-0 dark:scheme-dark"
                      aria-label={m[unitKey]}
                      value={row[unitKey]}
                      onChange={(e) => {
                        const unit = e.target.value as Unit
                        if (
                          key === "size" &&
                          !compatible(unit).includes(row.usedUnit)
                        )
                          update(row, {
                            sizeUnit: unit,
                            usedUnit: unit,
                            used: "",
                          })
                        else update(row, { [unitKey]: unit })
                      }}
                    >
                      {options.map((u) => (
                        <option key={u} value={u}>
                          {unitLabel(m, u)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              {error && (
                <span
                  id={prefix + key + "error"}
                  role="alert"
                  className="text-destructive"
                >
                  {key === "price" ? m.priceError : m.positive}
                </span>
              )}
            </div>
          )
        }
        return (
          <fieldset
            key={row.id}
            className="grid min-w-0 grid-cols-2 gap-3 rounded-xl border p-4 lg:grid-cols-[1.15fr_0.85fr_1.45fr_1.45fr_1fr]"
          >
            <legend className="sr-only">{nameFor(i)}</legend>
            <label className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5 font-medium">
              <span className="self-end">{m.name}</span>
              <Input
                id={prefix}
                dir="auto"
                className={inputClass}
                value={row.name}
                placeholder={nameFor(i)}
                onChange={(e) => update(row, { name: e.target.value })}
              />
            </label>
            {field("price")}
            {field("size")}
            {field("used")}
            <div className="col-span-2 flex min-w-0 items-center justify-between gap-2 lg:col-span-1 lg:row-span-3">
              <div>
                <span className="text-muted-foreground">{m.cost}</span>
                <div className="text-lg font-medium tabular-nums">
                  <bdi dir="ltr">{money(cost)}</bdi>
                </div>
              </div>
              {rows.length > 1 && (
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={m.remove.replace("{number}", String(i + 1))}
                  onClick={() => {
                    setRows(rows.filter((r) => r !== row))
                    focus((rows[i + 1] ?? rows[i - 1]!).id)
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
          </fieldset>
        )
      })}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          onClick={() => {
            const row = blank(next.current++)
            setRows([...rows, row])
            focus(row.id)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        {!total && <p className="text-muted-foreground">{m.incomplete}</p>}
      </div>
    </fieldset>
  )
}
