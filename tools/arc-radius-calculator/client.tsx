import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, read } from "./core/arc"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { chord: "800", height: "100" }
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

function Diagram({
  chord,
  height,
  radius,
}: {
  chord: number
  height: number
  radius: number
}) {
  const major = height > chord / 2
  const scale = Math.min(272 / (major ? radius * 2 : chord), 132 / height)
  const x = (chord * scale) / 2
  const h = height * scale
  const r = radius * scale
  const y = 78 + h / 2
  // Browsers lose precision on very large SVG radii. Below one pixel,
  // a quadratic through the same midpoint keeps the arc visible.
  const curve = h < 1 ? `Q0 ${y - 2 * h}` : `A${r} ${r} 0 ${major ? 1 : 0} 1`
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      viewBox="-160 0 320 188"
      className="mx-auto w-full max-w-sm text-sm"
    >
      <path
        d={`M${-x} ${y} ${curve} ${x} ${y}`}
        className="fill-indigo-500/15 stroke-indigo-600 dark:stroke-indigo-400"
        strokeWidth="2.5"
      />
      <path d={`M${-x} ${y}H${x}`} stroke="currentColor" strokeWidth="1.5" />
      <path d={`M0 ${y}v${-h}`} stroke="currentColor" strokeDasharray="4 2" />
      <g fill="currentColor">
        <circle cx={-x} cy={y} r="3" />
        <circle cx={x} cy={y} r="3" />
        <text x="6" y={h < 36 ? y - h - 6 : 82}>
          h
        </text>
        <text textAnchor="middle" y={y + 19}>
          c
        </text>
      </g>
    </svg>
  )
}

export default function ArcRadiusCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(example)
  const [unit, setUnit] = useState("mm")
  const chord = read(input.chord, lang)
  const height = read(input.height, lang)
  const result =
    chord !== null && height !== null ? calculate(chord, height) : null
  function format(value: number) {
    return value.toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 10,
      notation: value < 1e-6 || value >= 1e12 ? "scientific" : "standard",
    })
  }
  const rows =
    result &&
    ([
      [m.radius, format(result.radius) + " " + unit],
      [m.diameter, format(result.diameter) + " " + unit],
      [m.length, format(result.length) + " " + unit],
      [m.angle, format(result.angle) + "°"],
      [m.area, format(result.area) + " " + unit + "²"],
    ] as const)
  const line = (label: string, value: string) =>
    label + " · \u2066" + value + "\u2069"
  const copy =
    rows &&
    [
      line(m.chord, input.chord.trim() + " " + unit),
      line(m.height, input.height.trim() + " " + unit),
      ...rows.map(([label, value]) => line(label, value)),
    ].join("\n")
  function field(key: keyof typeof example, value: number | null) {
    const bad = value !== null && !(value > 0)
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="block leading-snug" htmlFor={id + key}>
          {m[key]}{" "}
          <bdi dir="ltr">
            {key === "chord" ? "c" : "h"} ({unit})
          </bdi>
        </Label>
        <Input
          ref={key === "chord" ? first : undefined}
          id={id + key}
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          className="h-11 min-w-0 md:text-base"
          aria-invalid={bad}
          aria-describedby={bad ? id + key + "error" : undefined}
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {bad && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.hint}
        </p>
        {field("chord", chord)}
        {field("height", height)}
        <div className="grid gap-1.5">
          <Label htmlFor={id + "unit"}>{m.unit}</Label>
          <select
            id={id + "unit"}
            aria-describedby={id + "hint"}
            dir="ltr"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="h-11 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
          >
            {["mm", "cm", "m", "in", "ft"].map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.unitHint}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setInput(example)
              setUnit("mm")
            }}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput({ chord: "", height: "" })
              first.current?.focus()
            }}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.radius}</h2>
          {copy && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          )}
        </div>
        <div role="status" className="grid gap-3">
          {rows && result ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {rows[0][1]}
              </bdi>
              <figure>
                <Diagram {...result} />
                <figcaption className="text-center text-sm text-muted-foreground">
                  {result.height === result.chord / 2
                    ? m.half
                    : result.height > result.chord / 2
                      ? m.major
                      : m.minor}
                </figcaption>
              </figure>
              <dl>
                {rows.slice(1).map(([label, value]) => (
                  <div
                    className="flex flex-wrap justify-between gap-x-2 border-t py-2.5"
                    key={label}
                  >
                    <dt>{label}</dt>
                    <dd className="font-medium tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-muted-foreground">
              {chord === null || height === null
                ? m.empty
                : chord > 0 && height > 0
                  ? m.range
                  : "—"}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
