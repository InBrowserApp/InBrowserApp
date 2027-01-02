import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, fields, type Unit } from "./core/yardage"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const card =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
export default function FabricYardageCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [unit, setUnit] = useState<Unit>("in")
  const [plans, setPlans] = useState({ in: example("in"), cm: example("cm") })
  const [rotate, setRotate] = useState(false)
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const input = plans[unit]
  const { errors, result } = calculate(input, unit, lang)
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  }).format
  const symbols = {
    bolt: unit,
    width: unit,
    length: unit,
    count: "",
    shrink: "%",
  }
  const directions = rotate
    ? (["straight", "rotated"] as const)
    : (["straight"] as const)
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const output =
    result &&
    directions.map((k) => {
      const plan = result[k]
      const title = m[k]
      if (!plan) return { title, lines: [] }
      const { width, length, count } = result.size
      const bolt = result.usable
      const w = k === "straight" ? width : length
      const h = k === "straight" ? length : width
      const scale = Math.min(300 / bolt, 160 / plan.used)
      const diagram = count <= 240 && Math.min(w, h) * scale >= 3 && (
        <svg
          aria-hidden="true"
          className="mx-auto w-full max-w-80"
          viewBox="0 0 304 164"
        >
          <g
            transform={`translate(${(304 - bolt * scale) / 2} ${(164 - plan.used * scale) / 2})`}
          >
            <rect
              width={bolt * scale}
              height={plan.used * scale}
              className="fill-muted stroke-muted-foreground"
            />
            {Array.from({ length: count }, (_, i) => (
              <rect
                key={i}
                x={(i % plan.across) * w * scale}
                y={Math.floor(i / plan.across) * h * scale}
                width={w * scale}
                height={h * scale}
                className="fill-primary/20 stroke-foreground"
              />
            ))}
          </g>
        </svg>
      )
      const lines = [
        [m.buy, fmt(plan.buy) + (unit === "in" ? " yd" : " m")],
        [m.used, fmt(plan.used) + " " + unit],
        [m.across, fmt(plan.across)],
        [m.rows, fmt(plan.rows)],
      ] as const
      return { title, lines, diagram }
    })
  const copy =
    result && output?.some((p) => p.lines.length)
      ? [
          ...fields.map((k) =>
            line(m[k], (fmt(result.size[k]) + " " + symbols[k]).trimEnd())
          ),
          ...output.map(({ title, lines }) =>
            [
              title,
              ...(lines.length
                ? lines.map(([label, value]) => line(label, value))
                : [m.narrow]),
            ].join("\n")
          ),
          ...(rotate ? [m.grain] : []),
        ].join("\n")
      : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={card}>
        <div className={bar}>
          <label className="font-medium" htmlFor={id + "unit"}>
            {m.unit}
          </label>
          <select
            id={id + "unit"}
            dir="ltr"
            className="h-11 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
            aria-describedby={id + "units"}
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>in</option>
            <option>cm</option>
          </select>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "units"}>
          {m.units}
        </p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors[k]
            return (
              <div
                key={k}
                className={
                  "row-span-3 grid min-w-0 grid-rows-subgrid " +
                  (k === "bolt" ? "col-span-2" : "")
                }
              >
                <label
                  htmlFor={id + k}
                  className="self-end text-sm font-medium"
                >
                  {m[k]} {symbols[k] && <bdi dir="ltr">({symbols[k]})</bdi>}
                </label>
                <Input
                  ref={k === "bolt" ? first : undefined}
                  id={id + k}
                  dir="ltr"
                  inputMode={
                    k === "count"
                      ? "numeric"
                      : k === "shrink"
                        ? "decimal"
                        : "text"
                  }
                  autoComplete="off"
                  className="h-11 tabular-nums md:text-base"
                  value={input[k]}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "error" : undefined}
                  onChange={(e) =>
                    setPlans({
                      ...plans,
                      [unit]: {
                        ...input,
                        [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                      },
                    })
                  }
                />
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-destructive"
                    id={id + k + "error"}
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5 shrink-0"
            checked={rotate}
            onChange={(e) => setRotate(e.target.checked)}
          />
          {m.rotate}
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setPlans({ ...plans, [unit]: example(unit) })}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setPlans({
                ...plans,
                [unit]: {
                  bolt: "",
                  width: "",
                  length: "",
                  count: "",
                  shrink: "",
                },
              })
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
          <h2 className="font-medium">{m.buy}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div
          role="status"
          className={
            "grid min-w-0 gap-4 " + (rotate && result ? "sm:grid-cols-2" : "")
          }
        >
          {output
            ? output.map(({ title, lines, diagram }) => (
                <div key={title} className="grid min-w-0 content-start gap-3">
                  {rotate && <h3 className="text-sm font-medium">{title}</h3>}
                  {lines.length ? (
                    <>
                      <dl className="grid gap-3 text-sm tabular-nums">
                        {lines.map(([label, value], i) => (
                          <div
                            key={label}
                            className={i ? bar : "border-b pb-3"}
                          >
                            <dt
                              className={
                                i ? "text-muted-foreground" : "sr-only"
                              }
                            >
                              {label}
                            </dt>
                            <dd
                              className={
                                i ? "font-medium" : "text-2xl font-semibold"
                              }
                            >
                              <bdi dir="ltr">{value}</bdi>
                            </dd>
                          </div>
                        ))}
                      </dl>
                      {diagram}
                    </>
                  ) : (
                    <p className="text-sm text-destructive">{m.narrow}</p>
                  )}
                </div>
              ))
            : !Object.keys(errors).length && (
                <p className="text-sm text-muted-foreground">{m.empty}</p>
              )}
        </div>
        {rotate && <p className="text-sm text-muted-foreground">{m.grain}</p>}
      </section>
    </div>
  )
}
