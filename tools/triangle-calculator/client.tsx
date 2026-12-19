import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  calculate,
  fields,
  sides,
  angles,
  type Field,
  type Triangle,
} from "./core/tria"
import type english from "./messages/en.json"

export type Messages = typeof english
const rows = [...fields, "area", "perimeter"] as const

function Diagram({ t, label }: { t: Triangle; label: string }) {
  // Use the longest side as the base so the third vertex stays within its width.
  const [base, left, right] = [0, 1, 2].sort((i, j) =>
    t[sides[j]!].cmp(t[sides[i]!])
  ) as [number, number, number]
  const width = t[sides[base]!]
  const widthSquared = width.pow(2)
  const x =
    t[sides[right]!]
      .pow(2)
      .plus(widthSquared)
      .minus(t[sides[left]!].pow(2))
      .div(widthSquared.mul(2))
      .toNumber() * 200
  const h = t.area.mul(400).div(widthSquared).toNumber()
  const y = 112 + h / 2
  return (
    <svg
      role="img"
      aria-label={label}
      direction="ltr"
      viewBox="0 0 248 224"
      className="mx-auto w-full max-w-56 text-foreground"
    >
      <polygon
        points={`24,${y} 224,${y} ${24 + x},${y - h}`}
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <g textAnchor="middle" fontSize="18" fill="currentColor">
        <text x={24} y={y + 20}>
          {angles[left]}
        </text>
        <text x={224} y={y + 20}>
          {angles[right]}
        </text>
        <text x={24 + x} y={y - h - 8}>
          {angles[base]}
        </text>
      </g>
    </svg>
  )
}
export default function TriangleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const empty = fields.every((k) => !input[k].trim())
  const { results, error, field } = calculate(input, lang)
  const options = { maximumSignificantDigits: 12, useGrouping: false }
  const normal = new Intl.NumberFormat(lang, options)
  const scientific = new Intl.NumberFormat(lang, {
    ...options,
    notation: "scientific",
  })
  const solutions = results?.map((t, i) => {
    const label = m.solution.replace("{number}", String(i + 1))
    const lines = rows.map((k) => {
      const angle = k === "A" || k === "B" || k === "C"
      const n = t[k].toSignificantDigits(12)
      const value =
        (angle && n.eq(180) ? "< " : "") +
        (n.e < -6 || n.e >= 15 ? scientific : normal).format(n.toNumber()) +
        (angle ? "°" : "")
      const given = k === "area" || k === "perimeter" ? "" : input[k].trim()
      const copied = given ? given + (angle ? "°" : "") : value
      return { key: k, label: m[k], value, copied }
    })
    return { t, label, lines }
  })
  const two = solutions?.length === 2
  const copy =
    solutions
      ?.map(({ label, lines }) =>
        [
          ...(two ? [label] : []),
          ...lines.map((l) => l.label + " — " + l.copied),
        ].join("\n")
      )
      .join("\n\n") ?? ""
  function control(k: Field) {
    const angle = k === k.toUpperCase()
    return (
      <div
        key={k}
        className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5"
      >
        <Label htmlFor={id + k} className="leading-snug">
          {m[k]}
          {angle && " (°)"}
        </Label>
        <Input
          id={id + k}
          ref={k === "a" ? first : undefined}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[k]}
          aria-invalid={field === k}
          aria-describedby={field === k ? id + "error" : undefined}
          onChange={(e) =>
            setInput({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.known}</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? (
              <>
                <BookOpen />
                {m.example}
              </>
            ) : (
              <>
                <Eraser />
                {m.clear}
              </>
            )}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid grid-cols-2 gap-3">
          {sides.flatMap((s, i) => [control(s), control(angles[i]!)])}
        </div>
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </fieldset>
      <p role="status" className="sr-only">
        {two
          ? m.two
          : solutions?.[0]?.lines
              .filter((l) => l.key === "area" || l.key === "perimeter")
              .map((l) => l.label + " " + l.value)
              .join(", ")}
      </p>
      {solutions && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.results}</h2>
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              disabled={!ready}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          </div>
          {two && <p className="text-sm">{m.two}</p>}
          <div
            className={
              two ? "grid min-w-0 gap-4 sm:grid-cols-2" : "grid min-w-0"
            }
          >
            {solutions.map(({ t, label, lines }) => (
              <div className="min-w-0" key={label}>
                {two && (
                  <h3 className="text-center text-sm font-medium">{label}</h3>
                )}
                <Diagram t={t} label={m.diagram} />
                <dl className="divide-y text-sm">
                  {lines.map((line) => (
                    <div
                      className="flex flex-wrap justify-between gap-x-1 py-1.5"
                      key={line.key}
                    >
                      <dt>{line.label}</dt>
                      <dd className="ms-auto font-medium tabular-nums">
                        <bdi dir="ltr">{line.value}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{m.rounding}</p>
        </section>
      )}
    </div>
  )
}
