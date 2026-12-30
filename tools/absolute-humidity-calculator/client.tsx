import { useState, useRef, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  calculate,
  fields,
  defaults,
  display,
  options,
  type Values,
} from "./core/humidity"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
export default function AbsoluteHumidityCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState<Values>(blank)
  const [units, setUnits] = useState(defaults)
  const { errors, converted, result } = calculate(input, units, lang)
  const empty = fields.every((k) => !String(input[k]).trim())
  const values = {
    ...input,
    air: display("air", input, units, lang),
    volume: display("volume", input, units, lang),
  }
  function format(n: number, unit: string) {
    return (
      Math.abs(n).toLocaleString(
        lang,
        n !== 0 && (Math.abs(n) < 0.005 || Math.abs(n) >= 1e9)
          ? { maximumSignificantDigits: 4, notation: "scientific" }
          : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      ) +
      " " +
      unit
    )
  }
  const rows: [string, string][] = []
  if (result) {
    rows.push(
      [m.saturation, format(result.saturation, "g/m³")],
      [m.pressure, format(result.pressure, "hPa")]
    )
    if (result.mass !== null) rows.push([m.mass, format(result.mass, "g")])
    if (result.delta)
      rows.push([
        result.delta > 0 ? m.add : m.remove,
        format(result.delta, "g/m³") +
          (result.change !== null ? " · " + format(result.change, "g") : ""),
      ])
  }
  const copy = result
    ? [
        ...fields
          .filter((k) => values[k].trim())
          .map((k) => {
            const v = values[k].trim()
            return [
              m[k],
              k === "air" || k === "volume"
                ? v + " " + units[k]
                : lang === "tr"
                  ? "%" + v
                  : v + " %",
            ]
          }),
        [m.result, format(result.density, "g/m³")],
        ...rows,
      ]
        .map(
          ([label, v]) =>
            label +
            ": " +
            (lang === "ar" || lang === "he" ? "\u2068" + v + "\u2069" : v)
        )
        .concat(result.delta === 0 ? [m.same] : [])
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.readings}</h2>
          <Button
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              setUnits(defaults)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const key = k === "air" || k === "volume" ? k : null
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <label className="text-sm font-medium" htmlFor={id + k}>
                {m[k]}
                {!key && " (%)"}
              </label>
              <div className="flex gap-2">
                <Input
                  id={id + k}
                  dir="ltr"
                  className="h-11 tabular-nums md:text-base"
                  inputMode="decimal"
                  ref={k === "air" ? first : undefined}
                  value={values[k]}
                  autoComplete="off"
                  aria-invalid={errors[k]}
                  aria-describedby={errors[k] ? id + k + "error" : undefined}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
                {key && (
                  <select
                    dir="ltr"
                    className="h-11 w-20 rounded-md border border-input bg-background px-2 text-base"
                    aria-label={key === "air" ? m.tempUnit : m.volumeUnit}
                    value={units[key]}
                    onChange={(e) => {
                      const n = converted[key]
                      if (n !== null && Number.isFinite(n))
                        setInput({ ...input, [key]: n })
                      setUnits({ ...units, [key]: e.target.value })
                    }}
                  >
                    {options[key].map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                )}
              </div>
              {errors[k] && (
                <p
                  className="text-sm text-destructive"
                  id={id + k + "error"}
                  role="alert"
                >
                  {key === "air"
                    ? m.airError
                    : key === "volume"
                      ? m.volumeError
                      : m.humidityError}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-medium">{m.result}</h2>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
            {result ? format(result.density, "g/m³") : "—"}
          </bdi>
          {rows.map(([label, v]) => (
            <div className="grid min-w-0 gap-1 border-t pt-3" key={label}>
              <span className="text-sm text-muted-foreground">{label}</span>
              <bdi dir="ltr" className="text-lg font-medium tabular-nums">
                {v}
              </bdi>
            </div>
          ))}
          {result?.delta === 0 && <p>{m.same}</p>}
        </div>
        {result ? (
          <p className="text-sm text-muted-foreground">{m.note}</p>
        ) : (
          !Object.values(errors).some(Boolean) && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-11 max-w-full whitespace-normal"
        />
      </section>
    </div>
  )
}
