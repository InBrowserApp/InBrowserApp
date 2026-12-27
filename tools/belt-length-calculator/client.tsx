import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  example,
  minInput,
  maxInput,
  type Inputs,
  type Target,
  type Unit,
} from "./core/geometry"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
function Diagram({
  r,
  s,
  k,
  cos,
  distance: c,
}: NonNullable<ReturnType<typeof calculate>["result"]>) {
  const xA = r * k
  const yA = r * cos
  const xB = c + s * k
  const yB = s * cos
  const radius = Math.max(r, s)
  const pad = (r + s + c) * 0.04
  const height = radius + pad
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      className="h-44 w-full rounded-lg bg-muted/50"
      viewBox={[-r - pad, -height, c + r + s + 2 * pad, 2 * height].join(" ")}
    >
      <path
        d={`M0 0H${c}`}
        stroke="currentColor"
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
        opacity=".45"
      />
      {[r, s].map((size, i) => (
        <g key={i} transform={`translate(${i * c})`}>
          <circle
            r={size}
            fill="currentColor"
            fillOpacity=".06"
            stroke="currentColor"
            strokeOpacity=".5"
            vectorEffect="non-scaling-stroke"
          />
          <circle r={size * 0.37} className="fill-card" />
          <text
            textAnchor="middle"
            y={size * 0.15}
            fontSize={size * 0.43}
            className="fill-current font-semibold"
          >
            {i ? "B" : "A"}
          </text>
        </g>
      ))}
      <path
        d={`M${xA} ${-yA} L${xB} ${-yB}
            A${s} ${s} 0 ${k < 0 ? 1 : 0} 1 ${xB} ${yB}
            L${xA} ${yA}
            A${r} ${r} 0 ${k > 0 ? 1 : 0} 1 ${xA} ${-yA}Z`}
        fill="none"
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export default function BeltLengthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("mm")
  const [target, setTarget] = useState<Target>("length")
  const [input, setInput] = useState(() => example())
  const { errors, result, display } = calculate(input, target, unit, lang)
  const invalid = Object.keys(errors).length > 0
  const fmt = (n: number) =>
    n.toLocaleString(lang, { maximumSignificantDigits: 8, useGrouping: false })
  const rows = result
    ? ([
        [m[target], fmt(result[target]) + " " + unit],
        [m.span, fmt(result.span) + " " + unit],
        [m.wrapA, fmt(result.wrapA) + "°"],
        [m.wrapB, fmt(result.wrapB) + "°"],
      ] as const)
    : []
  const copy = rows.map(([label, value]) => label + " · " + value).join("\n")
  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5" key={key}>
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]} <bdi>({unit})</bdi>
        </Label>
        <Input
          id={id + key}
          name={key}
          inputMode="decimal"
          autoComplete="off"
          dir="ltr"
          value={display[key]}
          className="h-11 tabular-nums md:text-base"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) =>
            setInput({ ...input, [key]: { text: e.target.value, unit } })
          }
        />
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}{" "}
            {error === "positive" && (
              <bdi dir="ltr">
                {fmt(minInput)} – {fmt(maxInput)}
              </bdi>
            )}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div role="group" aria-label={m.solve} className="grid gap-2">
          <span className="text-sm font-medium">{m.solve}</span>
          <div className="grid grid-cols-2 gap-2">
            {(["length", "distance"] as const).map((t) => (
              <Button
                key={t}
                className={button}
                variant={target === t ? "default" : "outline"}
                aria-pressed={target === t}
                onClick={() => setTarget(t)}
              >
                {m[t]}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium">{m.unit}</span>
          <div
            role="group"
            aria-label={m.unit}
            dir="ltr"
            className="flex gap-2"
          >
            {(["mm", "in"] as const).map((u) => (
              <Button
                key={u}
                variant={unit === u ? "secondary" : "outline"}
                className={button}
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u}
              </Button>
            ))}
          </div>
        </div>
        {field("a")}
        {field("b")}
        {field(target === "length" ? "distance" : "length")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={button}
            variant="outline"
            onClick={() => setInput(example())}
          >
            {m.example}
          </Button>
          <Button
            className={button}
            variant="ghost"
            onClick={() => setInput(example(true))}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className={invalid ? "sr-only" : panel}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {result ? (
            <>
              <Diagram {...result} />
              <dl className="grid gap-3">
                {rows.map(([label, value], i) => (
                  <div
                    key={label}
                    className={
                      i
                        ? "flex flex-wrap justify-between gap-x-3 border-t pt-3 text-sm"
                        : "grid gap-1"
                    }
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd
                      className={i ? "font-medium" : "text-2xl font-semibold"}
                    >
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : invalid ? null : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            value={copy}
            className={button}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
