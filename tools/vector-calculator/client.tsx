import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { component, solve } from "./core/vector"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["3", "4", "0", "-4", "3", "0"]
const labels = ["Ax", "Ay", "Az", "Bx", "By", "Bz"]
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
function Plot({
  vectors,
}: {
  vectors: { components: number[]; length: number }[]
}) {
  const max = Math.max(...vectors.map((v) => v.length))
  if (!max) return null
  const scale = 90 / max
  return (
    <svg
      viewBox="-155 -106 310 212"
      className="max-h-56 w-full rounded-lg bg-muted/50"
      aria-hidden="true"
      direction="ltr"
    >
      <path
        d="M-144 0H144M0 -98V98"
        className="stroke-muted-foreground/50"
        fill="none"
      />
      <g className="fill-muted-foreground text-xs">
        <text x="140" y="-6">
          x
        </text>
        <text x="7" y="-92">
          y
        </text>
      </g>
      {vectors.map(({ components: vec, length }, i) => {
        const size = length * scale
        const angle = (Math.atan2(-vec[1]!, vec[0]!) * 180) / Math.PI
        const tip = Math.min(10, size / 2)
        return (
          <g
            key={i}
            className={
              i
                ? "text-orange-700 dark:text-orange-400"
                : "text-sky-700 dark:text-sky-400"
            }
            fill="currentColor"
          >
            <g transform={`rotate(${angle})`}>
              <line
                x2={size - tip / 2}
                stroke="currentColor"
                strokeWidth={i ? 2.5 : 3}
                strokeDasharray={i ? "5 3" : undefined}
              />
              <path d={`M${size} 0l${-tip} ${-tip / 2}v${tip}Z`} />
            </g>
            <g transform={`translate(-140 ${i ? -58 : -80})`}>
              <line
                x2="20"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={i ? "5 3" : undefined}
              />
              <text x="26" y="5" className="text-sm font-semibold">
                {i ? "B" : "A"}
              </text>
            </g>
          </g>
        )
      })}
      <circle r="3" className="fill-foreground" />
    </svg>
  )
}
export default function VectorCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, setValues] = useState(example)
  const [dimension, setDimension] = useState(2)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const hint = useId()
  const indices = dimension === 2 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4, 5]
  const points = indices.map((i) => component(values[i]!, lang))
  const empty = points.every((point) => point === null)
  const invalid = points.includes("invalid")
  const result = solve(points, lang)
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const rows = result
    ? ([
        [m.dot, "A · B", result.dot],
        dimension === 2
          ? [m.det, "det(A, B)", result.product]
          : [m.cross, "A × B", result.product],
        [m.angle, "θ", result.angle],
        [m.length, "|A|", result.lengthA],
        [m.length, "|B|", result.lengthB],
        [m.sum, "A + B", result.sum],
        [m.difference, "A − B", result.difference],
      ] as const)
    : []
  const copy = result
    ? isolate(result.inputs) +
      "\n" +
      rows
        .map(([label, formula, value]) =>
          value ? label + " · " + isolate(formula + " = " + value) : m.zero
        )
        .join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className={bar}>
          <h2 className="font-medium">{m.vectors}</h2>
          <div
            role="group"
            aria-label={m.dimension}
            className="flex gap-1 rounded-lg bg-muted p-1"
          >
            {[2, 3].map((d) => (
              <Button
                key={d}
                type="button"
                variant={d === dimension ? "default" : "ghost"}
                aria-pressed={d === dimension}
                onClick={() => setDimension(d)}
                className="h-10"
              >
                {d}D
              </Button>
            ))}
          </div>
        </div>
        <div
          dir="ltr"
          className={
            dimension === 2
              ? "grid grid-cols-2 gap-3"
              : "grid grid-cols-3 gap-3"
          }
        >
          {indices.map((i, j) => (
            <label key={i} className="grid min-w-0 gap-1 text-sm font-medium">
              {labels[i]}
              <Input
                ref={i === 0 ? first : undefined}
                value={values[i]}
                className="h-11 min-w-0 font-mono md:text-base"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={points[j] === "invalid"}
                aria-describedby={
                  points[j] === "invalid" ? hint + "-error" : hint
                }
                onChange={(e) =>
                  setValues(
                    values.map((v, k) =>
                      i === k
                        ? e.target.value.replace(/\p{Bidi_Control}/gu, "")
                        : v
                    )
                  )
                }
              />
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" id={hint}>
          {m.hint}
        </p>
        {invalid && (
          <p
            role="alert"
            id={hint + "-error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <div className={bar}>
          <Button
            className={button}
            variant="outline"
            disabled={empty}
            onClick={() =>
              setValues([...values.slice(3), ...values.slice(0, 3)])
            }
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            className={button}
            variant="outline"
            onClick={() => {
              setValues(empty ? example : example.map(() => ""))
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {result && dimension === 2 && <Plot vectors={result.vectors} />}
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!result || !ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <span className="sr-only" role="status" aria-atomic="true">
          {result &&
            (result.angle ? m.angle + " " + isolate(result.angle) : m.zero)}
        </span>
        {result ? (
          <dl className="grid divide-y">
            {rows.map(([label, formula, value]) => (
              <div className={bar + " py-3"} key={formula}>
                <dt className="text-sm text-muted-foreground">
                  {label}{" "}
                  <bdi dir="ltr" className="font-medium text-foreground">
                    {formula}
                  </bdi>
                </dt>
                {value ? (
                  <dd dir="ltr" className="font-medium tabular-nums">
                    {value}
                  </dd>
                ) : (
                  <dd className="text-sm">{m.zero}</dd>
                )}
              </div>
            ))}
          </dl>
        ) : (
          !invalid && <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </fieldset>
  )
}
