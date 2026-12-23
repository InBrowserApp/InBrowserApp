import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  interpolate,
  maxNumberLength,
  number,
  table,
  type Point,
} from "./core/interpolate"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "0\t18\n10\t24\n20\t42\n30\t46"
type Result = ReturnType<typeof interpolate>

function Plot({ points, result: r }: { points: Point[]; result: Result }) {
  let min = r.y,
    max = r.y
  for (const { y } of points) {
    if (y.lt(min)) min = y
    if (y.gt(max)) max = y
  }
  const first = points[0]!.x,
    last = points.at(-1)!.x
  const left = r.x.lt(first) ? r.x : first
  const span = (r.x.gt(last) ? r.x : last).minus(left)
  const height = max.minus(min)
  function position({ x, y }: Point) {
    return [
      28 + 270 * x.minus(left).div(span).toNumber(),
      height.isZero() ? 80 : 140 - 120 * y.minus(min).div(height).toNumber(),
    ] as const
  }
  const [x, y] = position(r)
  return (
    <svg
      aria-hidden="true"
      className="max-h-56 w-full"
      direction="ltr"
      viewBox="0 0 320 170"
    >
      <path d="M16 8V150H310" className="stroke-muted-foreground" fill="none" />
      <g className="fill-muted-foreground text-xs">
        <text x="2" y="15">
          Y
        </text>
        <text x="302" y="165">
          X
        </text>
      </g>
      <polyline
        points={points.map((p) => position(p).join(",")).join(" ")}
        className="stroke-muted-foreground"
        fill="none"
        strokeWidth={2}
      />
      <g className="stroke-sky-700 dark:stroke-sky-400" fill="none">
        <path d={`M16 ${y}H${x}V150`} strokeDasharray="3 3" />
        {r.kind !== "exact" && (
          <path d={`M${position(r.a)}L${position(r.b)}`} strokeWidth={3} />
        )}
        {r.kind === "outside" && (
          <path
            d={`M${position(r.x.lt(first) ? r.a : r.b)}L${x} ${y}`}
            strokeWidth={2}
            strokeDasharray="5 3"
          />
        )}
      </g>
      {[r.a, r.b].map((p) => (
        <circle
          key={p.x.toString()}
          cx={position(p)[0]}
          cy={position(p)[1]}
          r={3.5}
          className="fill-foreground"
        />
      ))}
      <circle
        cx={x}
        cy={y}
        r={6}
        strokeWidth={2}
        className="fill-sky-700 stroke-background dark:fill-sky-400"
      />
    </svg>
  )
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const ref = useRef<HTMLTextAreaElement>(null)
  const [raw, setRaw] = useState(example)
  const [target, setTarget] = useState("15")
  const data = useMemo(() => table(raw, lang), [raw, lang])
  const tooLong = target.trim().length > maxNumberLength
  const x = tooLong ? null : number(target, lang)
  const result = data.kind === "valid" && x ? interpolate(data.points, x) : null
  const error =
    !raw.trim() || data.kind === "valid"
      ? ""
      : data.kind === "invalidRow" || data.kind === "duplicate"
        ? m[data.kind].replace("{line}", data.line.toLocaleString(lang))
        : m[data.kind]
  const invalidX = !!target.trim() && !x
  const decimal = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
  const fmt = (n: Point["x"]) => n.toString().replace(".", decimal)
  const pair = (p: Point) => "(" + fmt(p.x) + "; " + fmt(p.y) + ")"
  function reset(load: boolean) {
    setRaw(load ? example : "")
    setTarget(load ? "15" : "")
    ref.current?.focus()
  }
  return (
    <div className="grid gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "pairs"}>{m.pairs}</Label>
          <div className="flex flex-wrap gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => reset(true)}
            >
              <BookOpen aria-hidden="true" />
              {m.example}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => reset(false)}
            >
              <Eraser aria-hidden="true" />
              {m.clear}
            </Button>
          </div>
        </div>
        <div className="grid gap-2">
          <Textarea
            id={id + "pairs"}
            ref={ref}
            dir="ltr"
            spellCheck={false}
            className="max-h-72 min-h-32 resize-y font-mono leading-6 [tab-size:8]"
            aria-describedby={id + "hint"}
            aria-invalid={!!error}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
          />
          <div
            id={id + "hint"}
            className="grid gap-1 text-sm text-muted-foreground"
          >
            <p>{m.hint}</p>
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "x"}>{m.target}</Label>
          <Input
            dir="ltr"
            id={id + "x"}
            aria-invalid={invalidX}
            aria-describedby={invalidX ? id + "err" : undefined}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
          {invalidX && (
            <p
              id={id + "err"}
              role="alert"
              className="text-sm text-destructive"
            >
              {tooLong ? m.limit : m.invalidX}
            </p>
          )}
        </div>
      </div>
      <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-muted/30 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">
            {result ? m[result.kind] : m.estimate}
          </h2>
          {result && (
            <ToolCopyButton
              key={result.value.toString()}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              value={fmt(result.value)}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          )}
        </div>
        <output
          dir="ltr"
          className="text-start text-3xl font-semibold tabular-nums"
        >
          {result ? fmt(result.value) : "—"}
        </output>
        {result && data.kind === "valid" && (
          <>
            {result.kind === "outside" && (
              <p
                role="status"
                className="text-sm font-medium text-amber-800 dark:text-amber-300"
              >
                {m.warning}
              </p>
            )}
            <Plot points={data.points} result={result} />
            <div className="grid gap-1 text-sm">
              <p className="text-muted-foreground">{m.segment}</p>
              <bdi dir="ltr">
                {result.kind === "exact"
                  ? pair(result)
                  : pair(result.a) + " · " + pair(result.b)}
              </bdi>
              {result.kind !== "exact" && (
                <bdi dir="ltr" className="text-muted-foreground">
                  y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)
                </bdi>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
