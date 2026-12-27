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
  defaults,
  fields,
} from "./core/loss"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const empty: Values = {
  flow: "",
  diameter: "",
  length: "",
  roughness: "",
  density: "",
  viscosity: "",
}
export default function PipePressureDropCalculator({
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
    maximumSignificantDigits: 6,
    useGrouping: false,
  }).format
  const scientific = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    notation: "scientific",
  }).format
  function number(n: number, unit = "") {
    return (
      (n >= 1e8 || n < 1e-4 ? scientific : format)(n) +
      (unit ? "\u00a0" + unit : "")
    )
  }
  const water = { density: format(998.2), viscosity: format(1.002) }
  const example = {
    ...water,
    flow: format(60),
    diameter: format(25),
    length: format(10),
    roughness: format(0.0015),
  }
  const [values, setValues] = useState(example)
  const [selected, setSelected] = useState(defaults)
  const blank = fields.every((k) => !values[k].trim())
  const { errors, result } = calculate(values, selected, lang)
  const results: { key: keyof Messages; value: string }[] = []
  if (result) {
    if (result.regime !== "transition") {
      const p = result.pressure
      results.push(
        {
          key: "pressure",
          value: [
            number(p / 1000, "kPa"),
            number(p / 1e5, "bar"),
            number(p / 6894.757293168, "psi"),
          ].join(" · "),
        },
        {
          key: "head",
          value:
            number(result.head, "m") +
            " · " +
            number(result.head / 0.3048, "ft"),
        },
        { key: "factor", value: number(result.factor) }
      )
    }
    const re = number(result.re)
    const prefix =
      result.regime === "laminar" && re === format(2300)
        ? "<"
        : result.regime === "turbulent" && re === format(4000)
          ? ">"
          : ""
    results.push(
      {
        key: "velocity",
        value:
          number(result.velocity, "m/s") +
          " · " +
          number(result.velocity / 0.3048, "ft/s"),
      },
      { key: "re", value: prefix + re }
    )
  }
  const note = result?.regime === "transition" ? m.warning : m.note
  const line = (k: keyof Messages, text: string) =>
    m[k] +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
  const copy = result
    ? [
        ...fields.map((k) => line(k, values[k].trim() + " " + selected[k])),
        ...results.map(({ key, value }) => line(key, value)),
        m[result.regime],
        note,
      ].join("\n")
    : ""

  function field(k: Field) {
    const error = errors[k]
    const key = id + k
    const choices = Object.keys(units[k])
    const selectable = choices.length > 1
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={key} className="text-sm font-medium">
          {m[k]}
        </label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={key}
            ref={k === "flow" ? first : undefined}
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
              (k === "roughness" ? " " + id + "hint" : "")
            }
          />
          <span
            dir="ltr"
            id={key + "unit"}
            className={
              selectable
                ? "sr-only"
                : "w-28 shrink-0 ps-3 text-sm whitespace-nowrap"
            }
          >
            {selected[k]}
          </span>
          {selectable && (
            <select
              dir="ltr"
              className="h-11 w-28 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              aria-label={m.unit.replace("{field}", m[k])}
              value={selected[k]}
              onChange={(e) =>
                setSelected({ ...selected, [k]: e.target.value })
              }
            >
              {choices.map((u) => (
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
              setValues(blank ? example : empty)
              if (blank) setSelected(defaults)
              first.current?.focus()
              if (blank) queueMicrotask(() => first.current?.select())
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        {field("flow")}
        {field("diameter")}
        {field("length")}
        <div className="grid gap-1.5">
          {field("roughness")}
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className={row + " border-t pt-2"}>
          <h3 className="font-medium">{m.fluid}</h3>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setValues({ ...values, ...water })
              setSelected({ ...selected, viscosity: defaults.viscosity })
            }}
          >
            {m.water}
          </Button>
        </div>
        {field("density")}
        {field("viscosity")}
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          {result ? (
            <>
              <p className="text-sm font-medium">{m[result.regime]}</p>
              <dl className="grid min-w-0 gap-4">
                {results.map(({ key, value }) => (
                  <div key={key} className="grid min-w-0 gap-1 border-b pb-3">
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd
                      className={
                        key === "pressure" || key === "head"
                          ? "text-lg font-semibold"
                          : ""
                      }
                    >
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{note}</p>
      </section>
    </div>
  )
}
