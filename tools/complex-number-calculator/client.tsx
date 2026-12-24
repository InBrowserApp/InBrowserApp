import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, part, operations, type Operation } from "./core/complex"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["3", "4", "1", "-2"]
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
function Plane({ real, imaginary }: { real: number; imaginary: number }) {
  const scale = 76 / (Math.max(Math.abs(real), Math.abs(imaginary)) || 1)
  const x = scale * real,
    y = -scale * imaginary
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      className="max-h-48 w-full rounded-lg bg-muted/50"
      viewBox="-155 -100 310 200"
    >
      <path d="M-144 0H144M0 -92V92" className="stroke-muted-foreground/60" />
      <g className="fill-muted-foreground text-xs">
        <text x="126" y="-6">
          Re
        </text>
        <text x="7" y="-84">
          Im
        </text>
      </g>
      <g className="stroke-sky-700 dark:stroke-sky-400" fill="none">
        <path d={`M0 ${y}H${x}V0`} strokeDasharray="4 4" />
        <line x2={x} y2={y} strokeWidth="2.5" />
      </g>
      <circle r="2.5" className="fill-foreground" />
      <circle cx={x} cy={y} r="5" className="fill-sky-700 dark:fill-sky-400" />
    </svg>
  )
}
export default function ComplexNumberCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [op, setOp] = useState<Operation>("multiply")
  const [values, setValues] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const single = op === "single"
  const parts = values.slice(0, single ? 2 : 4).map((v) => part(v, lang))
  const empty = parts.every((p) => p === null)
  const solved = calculate(parts, op, lang)
  const error = parts.includes("invalid")
    ? m.invalid
    : solved === "zero"
      ? m.zero
      : null
  const r = solved === "zero" ? null : solved
  const rows = r
    ? ([
        [m.conjugate, r.conjugate],
        [m.magnitude, r.magnitude],
        [m.angle, r.angle],
        [m.polar, r.polar],
      ] as const)
    : []
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy = r
    ? [[m.result, r.answer], ...rows]
        .map(([label, value]) =>
          value
            ? label + " · " + isolate(value)
            : label === m.angle
              ? m.undefined
              : null
        )
        .filter(Boolean)
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.operation}
          <select
            className="h-11 max-w-full min-w-0 rounded-md border border-input bg-background px-3 text-base"
            value={op}
            onChange={(e) => setOp(e.target.value as Operation)}
          >
            {(Object.keys(operations) as Operation[]).map((k) => (
              <option key={k} value={k}>
                {m[k]} ·{" "}
                {isolate(k === "single" ? "z₁" : "z₁ " + operations[k] + " z₂")}
              </option>
            ))}
          </select>
        </label>
        {(single ? ["z₁"] : ["z₁", "z₂"]).map((name, i) => (
          <fieldset className="min-w-0" key={name}>
            <legend className="mb-2 font-semibold">{name}</legend>
            <div className="grid grid-cols-2 gap-3">
              {[m.real, m.imaginary].map((label, j) => {
                const k = 2 * i + j
                const bad =
                  parts[k] === "invalid" || (i === 1 && solved === "zero")
                return (
                  <label
                    className="grid min-w-0 grid-rows-[1fr_auto] gap-1 text-sm font-medium"
                    key={j}
                  >
                    <span className="self-end">{label}</span>
                    <Input
                      ref={k === 0 ? first : undefined}
                      dir="ltr"
                      value={values[k]}
                      className="h-11 min-w-0 font-mono md:text-base"
                      spellCheck={false}
                      autoComplete="off"
                      aria-invalid={bad}
                      aria-describedby={bad ? id + "err" : id}
                      onChange={(e) =>
                        setValues(
                          values.map((v, index) =>
                            index === k
                              ? e.target.value.replace(/\p{Bidi_Control}/gu, "")
                              : v
                          )
                        )
                      }
                    />
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}
        <p id={id} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {error && (
          <p role="alert" className="text-sm text-destructive" id={id + "err"}>
            {error}
          </p>
        )}
        <div className={bar}>
          {!single && (
            <Button
              className={button}
              variant="outline"
              disabled={empty}
              onClick={() =>
                setValues([...values.slice(2), ...values.slice(0, 2)])
              }
            >
              <ArrowLeftRight />
              {m.swap}
            </Button>
          )}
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
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !r}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {r ? (
          <>
            <output className="text-2xl font-semibold" aria-label={m.result}>
              <bdi dir="ltr">{r.answer}</bdi>
            </output>
            <dl className="grid gap-3">
              {rows.map(([label, value]) =>
                value ? (
                  <div className={bar} key={label}>
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-medium tabular-nums" dir="ltr">
                      {value}
                    </dd>
                  </div>
                ) : null
              )}
            </dl>
            {!r.angle && <p className="text-sm">{m.undefined}</p>}
            <Plane real={r.real} imaginary={r.imaginary} />
          </>
        ) : (
          !error && <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
