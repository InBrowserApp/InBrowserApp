import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, units, type Unit } from "./core/stairs"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const blank = { rise: "", run: "", count: "" }

export default function StairCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [enteredIn, setEnteredIn] = useState<Record<"rise" | "run", Unit>>({
    rise: "cm",
    run: "cm",
  })
  const [unit, setUnit] = useState<Unit>("cm")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const empty = Object.values(input).every((v) => !v.trim())
  const { rise, run, errors, result } = calculate(input, lang, unit, enteredIn)
  const editFormat = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 9,
  })
  function display(key: "rise" | "run", value: number | undefined) {
    return value && enteredIn[key] !== unit
      ? editFormat.format(value)
      : input[key]
  }
  const shown = {
    rise: display("rise", rise),
    run: display("run", run),
    count: input.count,
  }
  const fmt = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
  const length = (n: number) => fmt.format(n) + " " + unit
  const rows = result
    ? [
        [m.height, length(result.height)],
        [m.going, length(result.going)],
        [m.treads, fmt.format(result.treads)],
        [m.pitch, fmt.format(result.pitch) + "°"],
        [m.stride, length(result.stride)],
      ]
    : []
  const copy = [
    [m.rise, shown.rise + " " + unit],
    [m.run, shown.run + " " + unit],
    [m.count, input.count],
    ...rows,
  ]
    .map((row) => row.join(": "))
    .join("\n")
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel} aria-labelledby={id}>
        <div className={bar}>
          <h2 id={id} className="font-medium">
            {m.inputs}
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-9"
            onClick={() => {
              setInput(empty ? example : blank)
              if (empty) {
                setUnit("cm")
                setEnteredIn({ rise: "cm", run: "cm" })
              }
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className={bar}>
          <label htmlFor={id + "unit"} className="text-sm font-medium">
            {m.unit}
          </label>
          <select
            id={id + "unit"}
            className="h-10 rounded-md border border-input bg-background px-3 dark:scheme-dark"
            dir="ltr"
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            {Object.keys(units).map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        {(["rise", "run", "count"] as const).map((key) => {
          const error = errors[key]
          return (
            <div className="grid min-w-0 gap-1.5" key={key}>
              <label className="text-sm font-medium" htmlFor={id + key}>
                {m[key]} {key !== "count" && <bdi dir="ltr">({unit})</bdi>}
              </label>
              <Input
                id={id + key}
                ref={key === "rise" ? first : undefined}
                value={shown[key]}
                dir="ltr"
                inputMode={key === "count" ? "numeric" : "decimal"}
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                aria-invalid={!!error}
                aria-describedby={error ? id + key + "error" : undefined}
                onChange={(e) => {
                  if (key !== "count")
                    setEnteredIn({ ...enteredIn, [key]: unit })
                  setInput({
                    ...input,
                    [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }}
              />
              {error && (
                <p
                  role="alert"
                  id={id + key + "error"}
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 whitespace-normal"
          />
        </div>
        {result ? (
          <>
            <Diagram
              label={m.diagram}
              rise={rise}
              run={run}
              treads={result.treads}
            />
            <dl className="grid divide-y" aria-live="polite">
              {rows.map(([label, value]) => (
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
          <p className="rounded-lg bg-muted p-4 text-sm">
            {Object.keys(errors).length ? "—" : m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
