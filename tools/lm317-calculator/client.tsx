import { useId, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Mode, type Field } from "./core/regulator"
import type Decimal from "decimal.js"
import type english from "./messages/en.json"
export type Messages = typeof english
const units = { r1: "Ω", r2: "Ω", target: "V", adj: "µA" }
const card =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function LM317Calculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [mode, setMode] = useState<Mode>("findR")
  const example = { target: "5", r1: "240", r2: "720", adj: "50" }
  const [input, setInput] = useState(example)
  const fields: Field[] = [mode === "findR" ? "target" : "r2", "r1", "adj"]
  const { errors, result: r } = calculate(input, mode, lang)
  const number = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
  }).format
  const format = (n: Decimal, unit: string) => number(n.toNumber()) + " " + unit
  const resistance = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 3,
    useGrouping: false,
  }).format
  function voltage(output: Decimal, delta?: Decimal) {
    const text = format(output, "V")
    if (output.gt(37) && text === number(37) + " V") return "> " + text
    if (delta && !delta.isZero() && text === format(output.minus(delta), "V"))
      return (delta.isPositive() ? "> " : "< ") + text
    return text
  }
  const heading = mode === "findR" ? m.ideal : m.output
  const primary = r
    ? r.ideal
      ? resistance(r.ideal.toNumber()) + " Ω"
      : voltage(r.output)
    : "—"
  const rows = r
    ? [
        ...(r.part && r.delta
          ? ([
              [m.part, format(r.part, "Ω")],
              [m.actual, voltage(r.output, r.delta)],
              [m.delta, format(r.delta, "V")],
            ] as const)
          : []),
        [m.current, format(r.current, "mA")] as const,
      ]
    : []
  const notes = (["short", "outside", "load"] as const).filter((k) => r?.[k])
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = r
    ? [
        ...fields.map((k) => line(m[k], input[k].trim() + " " + units[k])),
        line(heading, primary),
        ...rows.map(([label, value]) => line(label, value)),
        ...notes.map((k) => m[k]),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={card}>
        <h2 className="font-medium">{m.solve}</h2>
        <div
          role="group"
          aria-label={m.solve}
          className="grid grid-cols-2 gap-2"
        >
          {(["findR", "findV"] as const).map((k) => (
            <Button
              key={k}
              className={action}
              variant={mode === k ? "default" : "outline"}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {fields.map((k, i) => (
          <div key={k} className="grid min-w-0 gap-1.5">
            <label htmlFor={id + k} className="text-sm font-medium">
              {m[k]} <bdi dir="ltr">({units[k]})</bdi>
            </label>
            <Input
              ref={i === 0 ? first : undefined}
              id={id + k}
              dir="ltr"
              inputMode="decimal"
              autoComplete="off"
              className="h-11 tabular-nums md:text-base"
              value={input[k]}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? id + k + "error" : undefined}
              onChange={(e) =>
                setInput({
                  ...input,
                  [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                })
              }
            />
            {errors[k] && (
              <p
                role="alert"
                id={id + k + "error"}
                className="text-sm text-destructive"
              >
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInput(example)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput({ target: "", r1: "", r2: "", adj: "" })
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={card}>
        <div className={bar}>
          <h2 className="font-medium">{heading}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-4 tabular-nums">
          <strong className="text-3xl">
            <bdi dir="ltr">{primary}</bdi>
          </strong>
          {r ? (
            <>
              <dl className="grid gap-3 border-t pt-4">
                {rows.map(([key, value]) => (
                  <div key={key} className={bar + " text-sm"}>
                    <dt>{key}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {notes.map((note) => (
                <p
                  key={m[note]}
                  className={
                    note === "outside"
                      ? "text-sm text-destructive"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {m[note]}
                </p>
              ))}
            </>
          ) : (
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
      </section>
    </div>
  )
}
