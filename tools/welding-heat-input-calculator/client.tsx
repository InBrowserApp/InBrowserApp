/// <reference lib="es2023.intl" />
import type Decimal from "decimal.js"
import { useEffect, useState, useRef, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  units,
  type Values,
  type Field,
  type Options,
} from "./core/energy"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const empty: Values = {
  voltage: "",
  current: "",
  speed: "",
  length: "",
  time: "",
  efficiency: "",
}
const initial: Options = { timed: false, speed: "mm/min", length: "mm" }

export default function WeldingHeatCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 7,
    useGrouping: false,
  }).format
  const scientific = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 7,
    notation: "scientific",
  }).format
  function number(n: Decimal) {
    return (n.gte(1e9) || n.lt(0.00001) ? scientific : format)(
      n.toFixed() as `${number}`
    )
  }
  const example = {
    ...empty,
    voltage: format(24),
    current: format(200),
    speed: format(300),
    efficiency: format(80),
  }
  const [values, setValues] = useState(example)
  const [options, setOptions] = useState(initial)
  const { timed } = options
  const fields: Field[] = timed
    ? ["voltage", "current", "length", "time", "efficiency"]
    : ["voltage", "current", "speed", "efficiency"]
  const blank = fields.every((k) => !values[k].trim())
  const { result, errors } = calculate(values, options, lang)
  const energy = (n: Decimal) =>
    number(n) + "\u00a0kJ/mm · " + number(n.times("25.4")) + "\u00a0kJ/in"
  const results =
    result &&
    ([
      { key: "net", value: energy(result.net) },
      { key: "arc", value: energy(result.arc) },
      { key: "power", value: number(result.power) + "\u00a0kW" },
      {
        key: "speed",
        value:
          number(result.speed) +
          "\u00a0mm/min · " +
          number(result.speed.div("25.4")) +
          "\u00a0in/min",
      },
    ] as const)
  const unit = (k: Field) =>
    k === "speed" || k === "length" ? options[k] : units[k]
  const line = (k: keyof Messages, text: string) =>
    m[k] +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
  const copy = results
    ? [
        ...fields.map((k) => line(k, values[k].trim() + " " + unit(k))),
        ...results.map(({ key, value }) => line(key, value)),
        m.note,
      ].join("\n")
    : ""

  function field(k: Field) {
    const error = errors[k]
    const key = id + k
    const selectable = k === "speed" || k === "length"
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={key} className="text-sm font-medium">
          {m[k]}
        </label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={key}
            ref={k === "voltage" ? first : undefined}
            dir="ltr"
            className="h-11 min-w-0 tabular-nums md:text-base"
            autoComplete="off"
            inputMode="decimal"
            value={values[k]}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => setValues({ ...values, [k]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={
              key +
              "unit" +
              (error ? " " + key + "error" : "") +
              (k === "efficiency" ? " " + id + "hint" : "")
            }
          />
          <span
            dir="ltr"
            id={key + "unit"}
            className={selectable ? "sr-only" : "text-sm"}
          >
            {unit(k)}
          </span>
          {selectable && (
            <select
              dir="ltr"
              className="h-11 w-28 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              aria-label={m.unit.replace("{field}", m[k])}
              value={options[k]}
              onChange={(e) => setOptions({ ...options, [k]: e.target.value })}
            >
              {Object.keys(units[k]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={row}>
          <h2 className="font-semibold">{m.input}</h2>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setValues(
                blank
                  ? { ...example, length: format(100), time: format(20) }
                  : empty
              )
              if (blank) setOptions({ ...initial, timed })
              first.current?.focus()
              if (blank) queueMicrotask(() => first.current?.select())
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-x-3 gap-y-1.5 min-[380px]:grid-cols-2 min-[380px]:[&>div]:row-span-3 min-[380px]:[&>div]:grid-rows-subgrid">
          {field("voltage")}
          {field("current")}
        </div>
        <fieldset className="flex min-w-0 flex-wrap gap-x-5 text-sm">
          <legend className="font-medium">{m.method}</legend>
          {(["speed", "timed"] as const).map((key) => (
            <label key={key} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
                name={id}
                checked={timed === (key === "timed")}
                onChange={() =>
                  setOptions({ ...options, timed: key === "timed" })
                }
              />
              {m[key]}
            </label>
          ))}
        </fieldset>
        {timed ? (
          <>
            {field("length")}
            {field("time")}
          </>
        ) : (
          field("speed")
        )}
        <div className="grid gap-1.5">
          {field("efficiency")}
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !results}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          {results ? (
            <dl className="grid min-w-0 gap-4">
              {results.map(({ key, value }) => (
                <div key={key} className="grid min-w-0 gap-1 border-b pb-3">
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd
                    className={
                      key === "net" || key === "arc"
                        ? "text-lg font-semibold"
                        : ""
                    }
                  >
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
