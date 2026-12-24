import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  aspects,
  blank,
  calculate,
  convert,
  example,
  modes,
  units,
  type Field,
  type Mode,
  type Unit,
} from "./core/projector"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const select =
  "min-w-0 h-11 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"

export default function ProjectorCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(() => example(lang))
  const [mode, setMode] = useState<Mode>("distance")
  const [aspect, setAspect] = useState<(typeof aspects)[number]>("16:9")
  const [enteredUnit, setEnteredUnit] = useState<Unit>("m")
  const [unit, setUnit] = useState<Unit>("m")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const { result, errors } = calculate(input, mode, aspect, enteredUnit, lang)
  const empty =
    (mode === "size" || !input.diagonal.trim()) &&
    (mode === "distance" || !input.distance.trim()) &&
    (mode === "ratio" || (!input.min.trim() && !input.max.trim()))
  function field(k: Field) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + k} className="self-end text-sm font-medium">
          {m[k]}
        </label>
        <div className="flex items-center gap-2" dir="ltr">
          <Input
            id={id + k}
            ref={
              k === (mode === "size" ? "distance" : "diagonal")
                ? first
                : undefined
            }
            className="h-11 min-w-0 tabular-nums md:text-base"
            autoComplete="off"
            inputMode="decimal"
            value={
              k === "distance" && unit !== enteredUnit
                ? convert(input.distance, unit, lang)
                : input[k]
            }
            onChange={(e) => {
              if (k === "distance") setEnteredUnit(unit)
              set({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }}
            aria-invalid={!!error}
            aria-describedby={
              id + k + "unit" + (error ? " " + id + k + "err" : "")
            }
          />
          {k === "distance" ? (
            <select
              id={id + k + "unit"}
              aria-label={m.unit}
              value={unit}
              className={select + " shrink-0"}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option>m</option>
              <option>ft</option>
            </select>
          ) : (
            <span
              id={id + k + "unit"}
              className="shrink-0 text-sm whitespace-nowrap text-muted-foreground"
            >
              {k === "diagonal" ? "in" : ":1"}
            </span>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + k + "err"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function range(values: number[], suffix: string, scale = 1) {
    const numbers = values.map((n) =>
      (n / scale).toLocaleString(lang, {
        maximumSignificantDigits: 4,
        useGrouping: false,
      })
    )
    return [...new Set(numbers)].join("–") + suffix
  }
  function lengths(values: number[]) {
    return [range(values, " m"), range(values, " ft", units.ft)]
  }
  const main = mode === "size" ? "diagonal" : mode
  const rows = result
    ? {
        distance: lengths(result.distance),
        diagonal: [range(result.diagonal, " in")],
        width: lengths(result.width),
        height: lengths(result.height),
        ratio: [range(result.ratio, ":1")],
        aspect: [aspect],
      }
    : null
  const labels = { ...m, ratio: mode === "ratio" ? m.ratio : m.min }
  const keys = [
    "distance",
    "diagonal",
    "width",
    "height",
    "ratio",
    "aspect",
  ] as const
  const copy = rows
    ? keys
        .map(
          (key) =>
            labels[key] +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + rows[key].join(" / ") + "\u2069"
              : rows[key].join(" / "))
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              if (empty) {
                setUnit("m")
                setEnteredUnit("m")
                setAspect("16:9")
              }
              set(empty ? example(lang) : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.solve}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            className={select}
          >
            {modes.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.aspect}
          <select
            dir="ltr"
            className={select}
            value={aspect}
            onChange={(e) => setAspect(e.target.value as typeof aspect)}
          >
            {aspects.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        {mode !== "size" && field("diagonal")}
        {mode !== "distance" && field("distance")}
        {mode !== "ratio" && (
          <>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-y-1.5 sm:[&>div]:row-span-3 sm:[&>div]:grid-rows-subgrid">
              {field("min")}
              {field("max")}
            </div>
            <p className="text-sm text-muted-foreground">{m.zoom}</p>
          </>
        )}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m[mode]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !rows}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {rows ? (
          <>
            <output
              aria-label={m[mode]}
              className="grid gap-1 rounded-lg bg-muted p-4 text-center text-2xl font-semibold tabular-nums"
            >
              {rows[main].map((value) => (
                <bdi dir="ltr" key={value}>
                  {value}
                </bdi>
              ))}
            </output>
            <dl className="grid divide-y">
              {keys
                .filter((k) => k !== main)
                .map((k) => (
                  <div key={k} className={bar + " py-2"}>
                    <dt className="text-sm">{labels[k]}</dt>
                    <dd className="font-medium tabular-nums">
                      <bdi dir="ltr">{rows[k].join(" / ")}</bdi>
                    </dd>
                  </div>
                ))}
            </dl>
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm">{m.empty}</p>
        ) : null}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
    </div>
  )
}
