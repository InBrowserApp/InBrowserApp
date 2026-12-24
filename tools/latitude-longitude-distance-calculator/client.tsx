import { useEffect, useId, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { parsePair, measure } from "./core/distance"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = ["51.5074, -0.1278", "48.8566, 2.3522"]
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
function Compass({ angle }: { angle: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-94 -78 188 156"
      direction="ltr"
      className="h-36 w-full"
    >
      <circle r="52" className="fill-muted/50 stroke-border" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 15})`}
          d={i % 3 === 0 ? "M0 -52v9" : "M0 -52v4"}
          className="stroke-muted-foreground"
        />
      ))}
      <g className="fill-muted-foreground text-xs" textAnchor="middle">
        <text y="-60">0°</text>
        <text x="72" y="4">
          90°
        </text>
        <text y="70">180°</text>
        <text x="-72" y="4">
          270°
        </text>
      </g>
      <g transform={`rotate(${angle})`}>
        <path
          d="M0 -44L10 0L0 -4L-10 0Z"
          className="fill-sky-700 dark:fill-sky-400"
        />
        <path d="M0 44L10 0L0 -4L-10 0Z" className="fill-muted-foreground/50" />
      </g>
      <circle r="4" className="fill-background stroke-foreground" />
    </svg>
  )
}
export default function CoordinateDistanceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null),
    id = useId()
  const parsed = values.map(parsePair)
  const r = measure(parsed[0]!, parsed[1]!)
  const bad = parsed.includes("invalid")
  const empty = parsed.every((p) => p === null)
  function format(v: number) {
    return v.toLocaleString(lang, {
      maximumSignificantDigits: 8,
      notation: v > 0 && v < 0.000001 ? "scientific" : "standard",
    })
  }
  const distances = r
    ? [
        format(r.meters / 1000) + " km",
        format(r.meters) + " m",
        format(r.meters / 1609.344) + " mi",
        format(r.meters / 1852) + " nmi",
      ]
    : []
  const point = r?.midpoint
  const midpoint =
    point &&
    [point.lat, point.lon]
      .map((n) =>
        n
          .toFixed(7)
          .replace(/\.?0+$/, "")
          .replace(/^-0$/, "0")
      )
      .join(", ")
  const bearing =
    r?.bearing === undefined
      ? null
      : (Number(r.bearing.toFixed(2)) % 360).toLocaleString(lang) + "°"
  const note = r?.meters === 0 ? m.same : r?.multiple ? m.multiple : null
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = r
    ? [
        line(m.from, values[0]!.trim()),
        line(m.to, values[1]!.trim()),
        line(m.distance, distances.join(" · ")),
        bearing && line(m.bearing, bearing),
        midpoint && line(m.midpoint, midpoint),
        note,
      ]
        .filter(Boolean)
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        {[m.from, m.to].map((label, i) => (
          <label key={i} className="grid min-w-0 gap-1.5 text-sm font-medium">
            {label}
            <Input
              ref={i === 0 ? first : undefined}
              value={values[i]}
              dir="ltr"
              className="h-11 min-w-0 tabular-nums md:text-base"
              autoComplete="off"
              spellCheck={false}
              placeholder={example[i]}
              aria-invalid={parsed[i] === "invalid"}
              aria-describedby={parsed[i] === "invalid" ? id + "err" : id}
              onChange={(e) =>
                set(
                  values.map((v, k) =>
                    k === i
                      ? e.target.value.replace(/\p{Bidi_Control}/gu, "")
                      : v
                  )
                )
              }
            />
          </label>
        ))}
        <p id={id} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {bad && (
          <p role="alert" id={id + "err"} className="text-sm text-destructive">
            {m.invalid}
          </p>
        )}
        <div className={bar}>
          <Button
            variant="outline"
            className={button}
            disabled={empty}
            onClick={() => set([...values].reverse())}
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(empty ? example : ["", ""])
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
          <h2 className="font-medium">{m.distance}</h2>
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
            <output
              aria-label={m.distance}
              className="text-3xl font-semibold tabular-nums"
            >
              <bdi dir="ltr">{distances[0]}</bdi>
            </output>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm tabular-nums">
              {distances.slice(1).map((d) => (
                <bdi dir="ltr" key={d}>
                  {d}
                </bdi>
              ))}
            </div>
            {r.bearing !== undefined && (
              <div className="grid items-center gap-2 border-t pt-3 sm:grid-cols-[9rem_1fr]">
                <Compass angle={r.bearing} />
                <dl className="grid gap-3">
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      {m.bearing}
                    </dt>
                    <dd className="font-semibold">
                      <bdi dir="ltr">{bearing}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      {m.midpoint}
                    </dt>
                    <dd className="tabular-nums">
                      <bdi dir="ltr">{midpoint}</bdi>
                    </dd>
                  </div>
                </dl>
              </div>
            )}
            {note && <p className="text-sm">{note}</p>}
          </>
        ) : (
          !bad && <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
