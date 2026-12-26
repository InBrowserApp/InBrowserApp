import { useCallback, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  blank,
  calculate,
  fields,
  imperial,
  metric,
  type Field,
  type System,
} from "./core/grid"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function RebarCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [system, setSystem] = useState<System>("metric")
  const [input, setInput] = useState(blank)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const values = { ...blank }
    for (const key of fields)
      values[key] = node.querySelector<HTMLInputElement>(
        '[name="' + key + '"]'
      )!.value
    setInput(values)
    setSystem(node.querySelector("select")!.value as System)
  }, [])
  const isMetric = system === "metric"
  const unit = isMetric ? "mm" : "in"
  const large = isMetric ? "m" : "ft"
  const example = isMetric ? metric : imperial
  const { errors, result, message } = calculate(input, system, lang)
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 6,
  }).format
  const dimension = (n: number) => fmt(n / 1000) + " " + unit
  const total = result
    ? isMetric
      ? fmt(result.total / 1000000) + " m"
      : fmt(Math.floor(result.total / 12000)) +
        " ft " +
        dimension(result.total % 12000)
    : ""
  const rows = result
    ? (["along", "across"] as const).map((direction) => {
        const r = result[direction]
        return {
          direction,
          run: r,
          color:
            direction === "along"
              ? "text-sky-700 dark:text-sky-400"
              : "text-amber-700 dark:text-amber-400",
          cuts: fmt(r.bars) + " × " + dimension(r.cut),
          actual:
            (r.span % r.spaces ? "≈ " : "") +
            dimension(Math.round(r.span / r.spaces)),
        }
      })
    : []
  const line = (label: string, value: string) =>
    label +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        line(m.total, total),
        line(m.count, fmt(result.count)),
        line(m.diameter, dimension(result.diameter)),
        ...rows.flatMap((r) => [
          "",
          m[r.direction],
          line(m.cuts, r.cuts),
          line(m.actual, r.actual),
        ]),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors.has(key)
    return (
      <div className="grid min-w-0 content-end gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]} ({key === "length" || key === "width" ? large : unit})
        </Label>
        <Input
          id={id + key}
          name={key}
          value={input[key]}
          inputMode="decimal"
          dir="ltr"
          autoComplete="off"
          placeholder={example[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          className="h-11 min-w-0 tabular-nums md:text-base"
          aria-invalid={error}
          aria-describedby={
            error
              ? id + "error"
              : key === "cover"
                ? id + "coverHint"
                : undefined
          }
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        ref={hydrate}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "units"}>{m.units}</Label>
            <select
              id={id + "units"}
              dir="ltr"
              value={system}
              onChange={(e) => setSystem(e.target.value as System)}
              className="h-10 rounded-md border border-input bg-background px-3"
              aria-describedby={id + "hint"}
            >
              <option value="metric">m / mm</option>
              <option value="imperial">ft / in</option>
            </select>
          </div>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {field("length")}
          {field("width")}
          {field("diameter")}
          {field("cover")}
        </div>
        <p id={id + "coverHint"} className="text-sm text-muted-foreground">
          {m.coverHint}
        </p>
        {field("spacing")}
        {errors.size > 0 && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInput(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!Object.values(input).some(Boolean)}
            onClick={() => setInput(blank)}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.total}</span>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {result ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold">
                {total}
              </bdi>
              <span>
                {m.count} · {fmt(result.count)}
              </span>
              {rows.map((r) => (
                <div
                  className="grid gap-1 border-t pt-2 text-sm"
                  key={r.direction}
                >
                  <p className="flex items-center gap-2 font-medium">
                    <span
                      aria-hidden="true"
                      className={
                        "grid size-4 shrink-0 place-items-center " + r.color
                      }
                    >
                      <span
                        className={
                          r.direction === "along"
                            ? "h-0.5 w-4 bg-current"
                            : "h-4 w-0.5 bg-current"
                        }
                      />
                    </span>
                    {m[r.direction]}
                  </p>
                  <div className="flex flex-wrap justify-between gap-x-2">
                    <span>{m.cuts}</span>
                    <bdi dir="ltr" className="font-semibold">
                      {r.cuts}
                    </bdi>
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-2">
                    <span>{m.actual}</span>
                    <bdi dir="ltr">{r.actual}</bdi>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m[message]}</p>
          )}
        </div>
        {result && (
          <>
            <svg
              role="img"
              aria-label={m.view}
              viewBox={`0 0 ${result.x} ${result.y}`}
              className="mx-auto max-h-44 w-full"
            >
              <rect
                width={result.x}
                height={result.y}
                className="fill-muted stroke-muted-foreground"
                vectorEffect="non-scaling-stroke"
              />
              {rows.map(({ direction, run: r, color }) => {
                const d = Array.from({ length: r.bars }, (_, i) => {
                  const center = result.inset + (i * r.span) / r.spaces
                  return direction === "along"
                    ? `M${result.cover} ${center}h${r.cut}`
                    : `M${center} ${result.cover}v${r.cut}`
                }).join("")
                return (
                  <path
                    key={direction}
                    d={d}
                    className={color}
                    stroke="currentColor"
                    strokeWidth={Math.min(1.5, 100 / r.bars)}
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
            </svg>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        )}
      </div>
    </div>
  )
}
