import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { Decimal } from "decimal.js"
import { calculate, format } from "./core/mass"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-3 rounded-xl border p-4 sm:p-5"
const example = "2\t0\t0\n1\t6\t0\n3\t0\t4"
function Plot({ rows, center }: { rows: Decimal[][]; center: Decimal[] }) {
  const one = center.length === 1
  const zero = new Decimal(0)
  const xs = rows.map((r) => r[1]!)
  const ys = rows.map((r) => r[2] ?? zero)
  const left = Decimal.min(...xs),
    bottom = Decimal.min(...ys)
  // Translate before converting to pixels to keep nearby points distinct at large offsets.
  const width = Decimal.max(...xs).minus(left),
    height = Decimal.max(...ys).minus(bottom)
  const scale = Decimal.max(width.div(260), height.div(136))
  const factor = scale.isZero() ? new Decimal(1) : scale.pow(-1)
  const halfWidth = width.div(2),
    halfHeight = height.div(2)
  const x = (v: Decimal) =>
    160 + v.minus(left).minus(halfWidth).times(factor).toNumber()
  const y = (v: Decimal) =>
    90 - v.minus(bottom).minus(halfHeight).times(factor).toNumber()
  const cx = x(center[0]!),
    cy = one ? 90 : y(center[1]!)
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      viewBox={one ? "0 58 320 64" : "0 0 320 180"}
      className="w-full rounded-lg bg-background"
    >
      <g className="stroke-muted-foreground" fill="none">
        <path
          d={
            one
              ? "M12 90H301l-5 -4m5 4l-5 4"
              : "M16 10v155h285l-5 -4m5 4l-5 4M12 15l4 -5 4 5"
          }
        />
      </g>
      <g className="fill-muted-foreground text-xs">
        <text x="306" y={one ? 94 : 169}>
          x
        </text>
        {!one && (
          <text x="4" y="10">
            y
          </text>
        )}
      </g>
      {rows.map((row, i) => (
        <circle
          key={i}
          cx={x(row[1]!)}
          cy={y(row[2] ?? zero)}
          r="5"
          className="fill-primary/55"
        />
      ))}
      <path
        d="M-9 0H9M0 -9V9"
        transform={"translate(" + cx + " " + cy + ")"}
        strokeWidth="3"
        className="stroke-primary"
      />
    </svg>
  )
}
export default function CenterOfMassCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const analysis = useMemo(() => calculate(text, lang), [text, lang])
  const empty = analysis.kind === "empty"
  const error =
    analysis.kind === "large"
      ? m.large
      : analysis.kind === "invalid" || analysis.kind === "positive"
        ? m[analysis.kind].replace("{line}", analysis.line.toLocaleString(lang))
        : null
  const data = analysis.kind === "valid" ? analysis : null
  const coordinates = data?.center.map(
    (v, i) => "xyz"[i] + " = " + format(v, lang, data.rows, i + 1)
  )
  const total = data ? format(data.total, lang, data.rows, 0) : "—"
  const copy = coordinates
    ? [...coordinates, m.total + "  " + total].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.input}
          </Label>
          <Button
            variant={empty ? "outline" : "ghost"}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setText(empty ? example : "")
              area.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={area}
          id={id}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          placeholder={example}
          className="field-sizing-fixed h-48 resize-y overflow-auto font-mono leading-7 [tab-size:6]"
          value={text}
          onChange={(e) => setText(e.currentTarget.value)}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
        />
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div className={panel + " bg-muted/30"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.center}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className="h-auto min-h-10 whitespace-normal"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-3">
          <div
            dir="ltr"
            className="flex flex-wrap gap-x-5 gap-y-1 text-xl font-semibold tabular-nums"
          >
            {coordinates?.map((c) => <bdi key={c}>{c}</bdi>) ?? "—"}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <span>
              {m.total} <bdi dir="ltr">{total}</bdi>
            </span>
            <span>
              {m.points}{" "}
              <bdi>{data?.rows.length.toLocaleString(lang) ?? "—"}</bdi>
            </span>
          </div>
        </div>
        {data && (
          <>
            <Plot rows={data.rows} center={data.center} />
            <p className="text-sm text-muted-foreground">
              {data.center.length === 3 && (
                <strong className="block">{m.projection}</strong>
              )}
              {m.legend}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
