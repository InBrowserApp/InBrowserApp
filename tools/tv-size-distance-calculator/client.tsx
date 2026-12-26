import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Eye } from "@workspace/ui/icons"
import { calculate, example, units, type Unit } from "./core/viewing"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const hint = "text-sm text-muted-foreground"

function SightLines({ angle }: { angle: number }) {
  const slope = Math.tan((angle * Math.PI) / 360)
  const length = Math.min(180, 66 / slope)
  const half = length * slope
  return (
    <svg
      viewBox="0 0 230 140"
      aria-hidden="true"
      className="h-32 w-full text-sky-700 dark:text-sky-300"
    >
      <g transform={`translate(${126 - length / 2} 70)`}>
        <Eye x={-27} y={-10} width={20} height={20} />
        <path
          d={`M0 0L${length} ${-half}V${half}Z`}
          fill="currentColor"
          fillOpacity=".12"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d={`M0 0H${length}`}
          stroke="currentColor"
          strokeDasharray="4 4"
        />
        <path
          d={`M${length} ${-half}V${half}`}
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export default function TvSizeDistanceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(() => example(lang))
  const [unit, setUnit] = useState<Unit>("m")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const result = calculate(input, lang)
  const empty = !input.distance.trim() && !input.diagonal.trim()
  const distance =
    unit === input.unit || !result.meters
      ? input.distance
      : (result.meters / units[unit]).toLocaleString(lang, {
          maximumSignificantDigits: 5,
          useGrouping: false,
        })
  const format = (value: number, digits = 1) =>
    value.toLocaleString(
      lang,
      value < 10 ** -digits
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: digits }
    )
  const rows: [string, string][] = []
  if (result.size)
    rows.push([m.size, result.size.map((n) => format(n) + "″").join(" – ")])
  if (result.seating)
    rows.push([
      m.seating,
      result.seating.map((n) => format(n / units[unit], 2)).join(" – ") +
        " " +
        unit,
    ])
  if (result.panel)
    rows.push([
      m.panel,
      result.panel
        .map((n) => format(n / (unit === "ft" ? 0.0254 : 0.01)))
        .join(" × ") + (unit === "ft" ? " in" : " cm"),
    ])
  const angle = result.angle !== undefined ? format(result.angle) + "°" : ""
  const copy = [
    ...(result.meters ? [[m.distance, distance + " " + unit]] : []),
    ...(result.panel ? [[m.diagonal, input.diagonal + "″"]] : []),
    ...rows,
    ...(angle ? [[m.angle, angle]] : []),
  ]
    .map(
      ([label, value]) =>
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  function field(key: "distance" | "diagonal") {
    const isDistance = key === "distance"
    const invalid = isDistance ? result.distanceError : result.diagonalError
    return (
      <div className="grid gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <div dir="ltr" className="flex items-center gap-2">
          <Input
            ref={isDistance ? first : undefined}
            id={id + key}
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={isDistance ? distance : input.diagonal}
            onChange={(e) =>
              set({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                unit: isDistance ? unit : input.unit,
              })
            }
            aria-invalid={invalid}
            aria-describedby={
              id + key + "unit" + (invalid ? " " + id + key + "error" : "")
            }
          />
          <span
            id={id + key + "unit"}
            className={
              isDistance
                ? "sr-only"
                : "min-w-16 shrink-0 text-sm text-muted-foreground"
            }
          >
            {isDistance ? unit : m.inches}
          </span>
          {isDistance && (
            <select
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className="h-11 w-16 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
            >
              <option>m</option>
              <option>ft</option>
            </select>
          )}
        </div>
        {invalid && (
          <p
            id={id + key + "error"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.setup}</h2>
          <Button
            className={button}
            variant="outline"
            onClick={() => {
              set(empty ? example(lang) : { distance: "", diagonal: "", unit })
              if (empty) setUnit("m")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("distance")}
        {field("diagonal")}
        <div
          role="group"
          aria-label={m.sizes}
          dir="ltr"
          className="flex flex-wrap gap-2"
        >
          {[43, 55, 65, 75, 85].map((n) => (
            <Button
              key={n}
              variant={result.diagonal === n ? "default" : "outline"}
              className="h-10 flex-auto px-2"
              aria-pressed={result.diagonal === n}
              onClick={() => set({ ...input, diagonal: String(n) })}
            >
              {n}″
            </Button>
          ))}
        </div>
        <p className={hint}>{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || result.distanceError || result.diagonalError}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {rows.length ? (
          <div aria-live="polite">
            <dl className="grid divide-y">
              {rows.map(([label, value], index) => (
                <div
                  key={label}
                  className={
                    index === 0
                      ? "grid gap-1 rounded-lg bg-muted p-4 text-center"
                      : bar + " py-3"
                  }
                >
                  <dt className="text-sm">{label}</dt>
                  <dd
                    className={
                      index === 0
                        ? "text-2xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {result.angle !== undefined && (
              <div className="grid grid-cols-2 items-center gap-2 border-t pt-1">
                <SightLines angle={result.angle} />
                <div className="grid gap-1 text-center text-sm">
                  {m.angle}
                  <bdi
                    dir="ltr"
                    className="text-2xl font-semibold tabular-nums"
                  >
                    {angle}
                  </bdi>
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className={hint}>{m.empty}</p>
        )}
        <p className={hint}>{m.reference}</p>
      </section>
    </div>
  )
}
