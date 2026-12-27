import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  isDistance,
  modes,
  units,
  type Mode,
  type Unit,
} from "./core/ramp"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const label = "grid min-w-0 gap-1.5 text-sm font-medium"
const initialDisplay = {
  mode: example.mode,
  rise: example.riseUnit,
  value: example.valueUnit,
  output: example.valueUnit,
}

export default function RampCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const [display, setDisplay] = useState(initialDisplay)
  const { mode } = display
  const { rise, value, result, errors } = calculate(input, lang)
  const invalid = errors.rise || errors.value
  function editable(x: number, precise = false) {
    return x.toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: precise ? 17 : 12,
    })
  }
  // Switching views never feeds rounded dimensions back into the triangle.
  // On the next edit, keep the measurement the user is looking at fixed.
  const current =
    result && mode !== input.mode
      ? {
          ...input,
          mode,
          valueUnit: display.value,
          value: editable(
            result[mode] / (isDistance(mode) ? units[display.value] : 1),
            (mode === "length" && result.length < result.rise * 1.000001) ||
              (mode === "angle" && result.angle > 89.9999)
          ),
        }
      : input
  function changeMode(next: Mode) {
    setDisplay({ ...display, mode: next })
    if (!result) setInput({ ...input, mode: next, value: "" })
  }
  function unit(key: "rise" | "value" | "output", name: string) {
    return (
      <select
        dir="ltr"
        aria-label={name}
        className={select + " w-20 shrink-0"}
        value={display[key]}
        onChange={(e) =>
          setDisplay({ ...display, [key]: e.target.value as Unit })
        }
      >
        {Object.keys(units).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  function field(key: "rise" | "value") {
    const distance = key === "rise" || isDistance(mode)
    const n = key === "rise" ? rise : value
    const name = key === "rise" ? m.rise : m[mode]
    const error = errors[key]
    const hint = key === "value" && mode === "ratio"
    const converted =
      distance && display[key] !== current[`${key}Unit`] && n && n > 0
    return (
      <div className={label}>
        <label htmlFor={id + key}>{name}</label>
        <div
          dir={distance ? undefined : "ltr"}
          className="flex items-center gap-2"
        >
          {hint && (
            <bdi dir="ltr" className="shrink-0">
              1 :
            </bdi>
          )}
          <Input
            id={id + key}
            className="h-11 min-w-0 font-normal tabular-nums md:text-base"
            inputMode="decimal"
            autoComplete="off"
            dir="ltr"
            value={converted ? editable(n / units[display[key]]) : current[key]}
            onChange={(e) =>
              setInput({
                ...current,
                [key]: e.target.value,
                [key + "Unit"]: display[key],
              })
            }
            aria-invalid={!!error}
            aria-describedby={
              error ? id + key + "error" : hint ? id + "hint" : undefined
            }
          />
          {distance ? (
            unit(key, name + " · " + m.unit)
          ) : mode === "grade" ? (
            <span className={lang === "tr" ? "order-first" : undefined}>%</span>
          ) : mode === "angle" ? (
            "°"
          ) : null}
        </div>
        {error && (
          <span
            role="alert"
            id={id + key + "error"}
            className="font-normal text-destructive"
          >
            {m[error]}
          </span>
        )}
        {hint && (
          <p id={id + "hint"} className="font-normal text-muted-foreground">
            {m.hint}
          </p>
        )}
      </div>
    )
  }
  function format(n: number, style: "percent" | "decimal" = "decimal") {
    const scientific = n >= 1e6 || n < 0.001
    return (style === "percent" ? n / 100 : n).toLocaleString(lang, {
      style,
      useGrouping: false,
      notation: scientific ? "scientific" : "standard",
      maximumSignificantDigits: scientific ? 4 : 6,
    })
  }
  const length = (n: number) =>
    format(n / units[display.output]) + " " + display.output
  const values = result && {
    run: length(result.run),
    length: length(result.length),
    rise: length(result.rise),
    ratio: "1 : " + format(result.ratio),
    grade: format(result.grade, "percent"),
    angle:
      (result.angle > 89.9999 ? editable(result.angle) : format(result.angle)) +
      "°",
  }
  const keys = ["run", "length", "rise", "ratio", "grade", "angle"] as const
  const rtl = lang === "ar" || lang === "he"
  const copy = values
    ? keys
        .map(
          (k) =>
            m[k] + ": " + (rtl ? "\u2068" + values[k] + "\u2069" : values[k])
        )
        .join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="text-sm font-medium">
            {m.known}
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput(example)
              setDisplay(initialDisplay)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <select
          id={id}
          className={select + " -mt-2 w-full"}
          value={mode}
          onChange={(e) => changeMode(e.target.value as Mode)}
        >
          {modes.map((k) => (
            <option value={k} key={k}>
              {m[k]}
            </option>
          ))}
        </select>
        {field("rise")}
        {field("value")}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
          {m.output}
          {unit("output", m.output)}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
      <div className={invalid ? undefined : panel}>
        {result && values && (
          <Diagram
            rise={result.rise}
            run={result.run}
            title={m.diagram}
            labels={values}
          />
        )}
        <div aria-live="polite" aria-atomic="true">
          {values ? (
            <dl className="grid grid-cols-2 gap-4">
              {keys.map((k, i) => (
                <div
                  key={k}
                  className="row-span-2 grid grid-rows-subgrid gap-1"
                >
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd
                    className={
                      i < 2
                        ? "text-xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    <bdi dir="ltr">{values[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !invalid && <p className="text-muted-foreground">{m.missing}</p>
          )}
        </div>
        {values && (
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant="default"
            className="h-10"
          />
        )}
      </div>
    </fieldset>
  )
}
