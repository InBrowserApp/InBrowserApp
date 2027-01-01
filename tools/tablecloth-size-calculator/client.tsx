import { useId, useRef, useState, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  measurements,
  shapes,
  type Shape,
  type Field,
  type Unit,
} from "./core/cloth"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const line = "flex flex-wrap items-center justify-between gap-2"
const action = "min-h-11 h-auto max-w-full whitespace-normal"
const choice =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base"
export default function TableclothSizeCalculator({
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
  const [unit, setUnit] = useState<Unit>("cm")
  const [shape, setShape] = useState<Shape>("rectangle")
  const [mode, setMode] = useState<"find" | "check">("find")
  const check = mode === "check"
  const [input, setInput] = useState(() => measurements(true))
  const {
    result: r,
    format,
    digits,
    single,
    display,
    errors,
  } = calculate(input, shape, check, unit, lang)
  const empty = Object.values(display).every((v) => !v.trim())
  const main =
    shape === "square" ? m.side : shape === "round" ? m.diameter : m.length
  function field(k: Field, label: string) {
    const error = errors.has(k)
    return (
      <div key={k} className="grid min-w-0 content-start gap-1.5">
        <label className="grid gap-1.5 text-sm font-medium">
          {label} ({unit})
          <Input
            dir="ltr"
            className="h-11 text-base tabular-nums"
            inputMode="decimal"
            autoComplete="off"
            value={display[k]}
            ref={k === "length" ? first : undefined}
            aria-invalid={error}
            aria-describedby={error ? id + k : undefined}
            onChange={(e) =>
              setInput({ ...input, [k]: { text: e.currentTarget.value, unit } })
            }
          />
        </label>
        {error && (
          <p className="text-sm text-destructive" role="alert" id={id + k}>
            {k === "drop" ? m.invalidDrop : m.invalid}
          </p>
        )}
      </div>
    )
  }
  const size = (l: number, w: number) =>
    (single
      ? format(l, digits)
      : format(l, digits) + " × " + format(w, digits)) +
    " " +
    unit
  const sizes = r
    ? {
        table: size(r.length, r.width),
        cloth: size(r.clothLength, r.clothWidth),
      }
    : null
  const margin = (n: number) =>
    n === 0
      ? m.flush
      : (n < 0 ? m.short + " " : "") +
        "\u2066" +
        format(Math.abs(n), 5) +
        " " +
        unit +
        "\u2069"
  const edges = r
    ? [
        { label: single ? m.around : m.ends, n: r.ends },
        ...(single ? [] : [{ label: m.sides, n: r.sides }]),
      ]
    : []
  const copy = sizes
    ? [
        m[shape],
        m.table + " · \u2066" + sizes.table + "\u2069",
        m.cloth + " · \u2066" + sizes.cloth + "\u2069",
        ...edges.map(({ label, n }) => label + " · " + margin(n)),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid grid-cols-2 gap-2">
          {(["find", "check"] as const).map((key) => (
            <Button
              key={key}
              variant={mode === key ? "default" : "outline"}
              aria-pressed={mode === key}
              className={action}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.shape}
            <select
              className={choice}
              value={shape}
              onChange={(e) => setShape(e.target.value as Shape)}
            >
              {shapes.map((s) => (
                <option key={s} value={s}>
                  {m[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {m.unit}
            <select
              dir="ltr"
              className={choice}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option>cm</option>
              <option>in</option>
            </select>
          </label>
        </div>
        <fieldset className="grid min-w-0 auto-cols-fr grid-flow-col gap-3">
          <legend className="mb-2 font-semibold">{m.table}</legend>
          {field("length", main)}
          {!single && field("width", m.width)}
        </fieldset>
        {check ? (
          <>
            <fieldset className="grid min-w-0 auto-cols-fr grid-flow-col gap-3">
              <legend className="mb-2 font-semibold">{m.cloth}</legend>
              {field("clothLength", main)}
              {!single && field("clothWidth", m.width)}
            </fieldset>
            {!single && (
              <p className="text-sm text-muted-foreground">{m.align}</p>
            )}
          </>
        ) : (
          field("drop", m.drop)
        )}
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            setInput(measurements(empty))
            if (empty) {
              setShape("rectangle")
              setUnit("cm")
            }
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </fieldset>
      <section className={panel}>
        <div className={line}>
          <h2 className="font-semibold">{check ? m.fit : m.size}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div
          aria-live="polite"
          className="grid min-w-0 gap-2 rounded-lg bg-muted/60 p-4"
        >
          {sizes ? (
            check ? (
              edges.map(({ label, n }) => (
                <div key={label} className={line}>
                  <span className="text-sm">{label}</span>
                  <strong className={n < 0 ? "text-destructive" : ""}>
                    {margin(n)}
                  </strong>
                </div>
              ))
            ) : (
              <strong dir="ltr" className="text-center text-2xl tabular-nums">
                {sizes.cloth}
              </strong>
            )
          ) : (
            m.empty
          )}
        </div>
        {r && sizes && (
          <>
            <Diagram shape={shape} fit={r} label={m.diagram} />
            <dl className="grid gap-1.5 text-sm">
              {(["table", "cloth"] as const).map((k) => (
                <div key={k} className={line}>
                  <dt className="flex items-center gap-2">
                    <span
                      className={
                        "w-6 shrink-0 border-t-2 " +
                        (k === "table"
                          ? "border-dashed border-foreground"
                          : "border-teal-600 dark:border-teal-400")
                      }
                    />
                    {m[k]}
                  </dt>
                  <dd dir="ltr">{sizes[k]}</dd>
                </div>
              ))}
            </dl>
            {shape !== "round" && (
              <p className="text-sm text-muted-foreground">{m.note}</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}
