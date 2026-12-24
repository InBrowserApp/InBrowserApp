import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, modes, example, blank } from "./core/roof"
import type { Mode, Field } from "./core/roof"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function RoofPitchCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<Mode>("rise")
  const [input, setInput] = useState(example)
  const [unit, setUnit] = useState("m")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, result } = calculate(input, mode, lang)
  const empty = !input[mode].trim() && !input.run.trim() && !input.plan.trim()
  const fmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const small = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 5,
    notation: "scientific",
  })
  function format(n: number) {
    return (n >= 1e9 || (n > 0 && n < 0.0001) ? small : fmt).format(n)
  }
  const twelve = format(12)
  const suffix = {
    rise: unit,
    run: unit,
    pitch: ": " + twelve,
    grade: "%",
    angle: "°",
    plan: unit + "²",
  }
  function field(k: Field) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + k}>
          {m[k]}
        </label>
        <div className="flex items-center gap-2" dir="ltr">
          <Input
            ref={k === mode ? first : undefined}
            id={id + k}
            className="h-11 min-w-0 tabular-nums md:text-base"
            inputMode="decimal"
            autoComplete="off"
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={!!error}
            aria-describedby={
              id + k + "unit" + (error ? " " + id + k + "err" : "")
            }
          />
          <span
            id={id + k + "unit"}
            className="shrink-0 text-sm text-muted-foreground"
          >
            {suffix[k]}
          </span>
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
  const rows: [string, string, boolean?][] = []
  if (result) {
    const { pitch, grade, angle, factor, run, rise, length, plan, area } =
      result
    rows.push(
      [m.results, format(pitch) + ":" + twelve],
      [
        m.angle,
        (angle >= 89.9999995 ? "< " + format(90) : format(angle)) + "°",
      ],
      [m.grade, format(grade) + "%"],
      [m.factor, "× " + format(factor)]
    )
    if (run !== undefined)
      rows.push(
        [m.run, format(run) + " " + unit, true],
        [m.rise, format(rise!) + " " + unit, mode === "rise"],
        [m.length, format(length!) + " " + unit]
      )
    if (plan !== undefined)
      rows.push(
        [m.plan, format(plan) + " " + unit + "²", true],
        [m.area, format(area!) + " " + unit + "²"]
      )
  }
  const copy = rows
    .map(
      ([label, value]) =>
        label +
        ": " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1fr_1.2fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <label htmlFor={id + "mode"} className="font-medium">
            {m.known}
          </label>
          <Button
            size="sm"
            className={button}
            variant="outline"
            onClick={() => {
              first.current?.focus()
              setInput(empty ? example : blank)
              if (empty) {
                setMode("rise")
                setUnit("m")
              }
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <select
          id={id + "mode"}
          value={mode}
          className={select + " w-full"}
          onChange={(e) => setMode(e.target.value as Mode)}
        >
          {modes.map((k) => (
            <option key={k} value={k}>
              {k === "rise" ? m.measure : m[k]}
            </option>
          ))}
        </select>
        <div className={bar}>
          <label htmlFor={id + "unit"} className="text-sm font-medium">
            {m.units}
          </label>
          <select
            dir="ltr"
            id={id + "unit"}
            value={unit}
            className={select}
            onChange={(e) => setUnit(e.target.value)}
          >
            {["m", "cm", "ft", "in"].map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field(mode)}
          {field("run")}
        </div>
        <p className="text-sm text-muted-foreground">
          {mode === "rise" ? m.hint : m.optional}
        </p>
        {field("plan")}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result || !!errors.run || !!errors.plan}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <div className="grid min-w-0 grid-cols-1 items-center rounded-lg bg-muted/50 px-3 sm:grid-cols-[1fr_1.4fr]">
              <output
                aria-label={m.results}
                dir="ltr"
                className="pt-3 text-center text-3xl font-semibold tabular-nums sm:pt-0"
              >
                {rows[0]![1]}
              </output>
              <Diagram
                slope={result.slope}
                rise={format(result.pitch)}
                run={twelve}
              />
            </div>
            <dl className="grid divide-y">
              {rows
                .slice(1)
                .filter(([, , inputOnly]) => !inputOnly)
                .map(([label, value]) => (
                  <div key={label} className={bar + " py-2"}>
                    <dt className="text-sm">{label}</dt>
                    <dd className="font-medium tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
            </dl>
          </>
        ) : (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
