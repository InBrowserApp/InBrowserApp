import { useId, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Eraser, BookOpen, RotateCw } from "@workspace/ui/icons"
import { calculate, fields, type Values } from "./core/wind"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { heading: "180", from: "210", speed: "20" }
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
function Diagram({ angle }: { angle: number }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="mx-auto w-full max-w-48"
      aria-hidden="true"
    >
      <circle
        cx="100"
        cy="100"
        r="96"
        className="fill-muted/40 stroke-border"
      />
      <path
        d="M8 100H192"
        className="stroke-muted-foreground"
        strokeDasharray="3 5"
      />
      <rect
        x="86"
        y="32"
        width="28"
        height="140"
        rx="3"
        className="fill-muted stroke-muted-foreground"
      />
      <path
        d="M100 37V167"
        strokeDasharray="9 6"
        strokeWidth="2"
        className="stroke-muted-foreground"
      />
      <path d="M100 9L91 24H109Z" className="fill-foreground" />
      <g
        transform={`rotate(${angle} 100 100)`}
        className="fill-sky-700 dark:fill-sky-400"
      >
        <path
          d="M96 20H104V76H115L100 102L85 76H96Z"
          className="stroke-background"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  )
}
export default function CrosswindCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState<Values>(example)
  const [unit, setUnit] = useState("kt")
  const empty = fields.every((k) => !input[k].trim())
  const { invalid, opposite, result } = calculate(input, lang)
  function format(value: number) {
    // Remove trig noise at rounding ties before rounding to two decimals.
    const n = Number(Math.abs(value).toPrecision(13))
    const text =
      n > 0 && n < 0.005
        ? "< " + (0.01).toLocaleString(lang)
        : n.toLocaleString(lang, {
            maximumFractionDigits: 2,
            useGrouping: false,
          })
    return text + " " + unit
  }
  const rows = result
    ? [
        {
          label:
            result.cross > 0 ? m.right : result.cross < 0 ? m.left : m.cross,
          value: format(result.cross),
        },
        {
          label:
            result.along > 0 ? m.head : result.along < 0 ? m.tail : m.along,
          value: format(result.along),
        },
      ]
    : []
  const rtl = lang === "ar" || lang === "he"
  const copy = rows
    .map(
      ({ label, value }) =>
        label + " · " + (rtl ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        {fields.map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor={id + k}>{m[k]}</Label>
              {k === "heading" && (
                <Button
                  className={button}
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setInput(
                      empty ? example : { heading: "", from: "", speed: "" }
                    )
                    if (empty) setUnit("kt")
                    first.current?.focus()
                  }}
                >
                  {empty ? <BookOpen /> : <Eraser />}
                  {empty ? m.example : m.clear}
                </Button>
              )}
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <Input
                className="h-11 min-w-24 flex-1 md:text-base"
                ref={k === "heading" ? first : undefined}
                dir="ltr"
                inputMode="decimal"
                id={id + k}
                value={input[k]}
                onChange={(e) => setInput({ ...input, [k]: e.target.value })}
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  invalid.includes(k)
                    ? id + "error"
                    : k === "speed"
                      ? id + "unit"
                      : undefined
                }
              />
              {k === "heading" && (
                <Button
                  variant="outline"
                  className={button}
                  disabled={opposite === undefined}
                  onClick={() => setInput({ ...input, heading: opposite! })}
                >
                  <RotateCw />
                  {m.opposite}
                </Button>
              )}
              {k === "speed" && (
                <>
                  <span className="sr-only" id={id + "unit"}>
                    {unit}
                  </span>
                  <select
                    dir="ltr"
                    className="h-11 w-24 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                    aria-label={m.unit}
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                  >
                    {["kt", "m/s", "km/h", "mph"].map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </div>
        ))}
        {invalid.length > 0 && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.title}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={button}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" className="grid gap-3">
          {result ? (
            <>
              <dl className="grid gap-3 sm:grid-cols-2">
                {rows.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid content-between gap-1 rounded-lg bg-muted/60 p-3"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd
                      dir="ltr"
                      className="text-xl font-semibold tabular-nums rtl:text-right"
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              {!result.cross && !result.along && <p>{m.calm}</p>}
            </>
          ) : (
            !invalid.length && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        {result && !!(result.cross || result.along) && (
          <figure className="grid gap-2">
            <Diagram angle={result.angle} />
            <figcaption className="text-center text-sm text-muted-foreground">
              {m.diagram}
            </figcaption>
          </figure>
        )}
      </section>
    </div>
  )
}
