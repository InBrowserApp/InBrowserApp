import { Graph } from "./graph"
import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Slider } from "@workspace/ui/components/ui/slider"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  factors,
  flight,
  position,
  read,
  type Field,
  type Units,
} from "./core/motion"
import type english from "./messages/en.json"
export type Messages = typeof english
const initial: Units = { speed: "m/s", angle: "°", height: "m" }
const example = {
  speed: { text: "20", factor: 1 },
  angle: { text: "45", factor: 1 },
  height: { text: "0", factor: 1 },
}
const fields = ["speed", "angle", "height"] as const
const rows = ["range", "peak", "time", "landing"] as const
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function ProjectileMotionCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [units, setUnits] = useState(initial)
  const [point, setPoint] = useState(50)
  const factor = {
    speed: factors.speed[units.speed],
    angle: 1,
    height: factors.height[units.height],
  }
  const values = {
    speed: read(input.speed, factor.speed, lang),
    angle: read(input.angle, factor.angle, lang),
    height: read(input.height, factor.height, lang),
  }
  const {
    speed: { value: v },
    angle: { value: a },
    height: { value: h },
  } = values
  const invalid = {
    speed: v !== null && !(v >= 0),
    angle: a !== null && !(Math.abs(a) <= 90),
    height: h !== null && !(h >= 0),
  }
  const error = fields.some((k) => invalid[k])
  const result =
    error || v === null || a === null || h === null ? null : flight(v, a, h)
  function fmt(n: number, unit: string) {
    const scientific = (n > 0 && n < 0.0001) || n >= 1e9
    return (
      n.toLocaleString(
        lang,
        n < 1 || scientific
          ? {
              notation: scientific ? "scientific" : "standard",
              maximumSignificantDigits: 4,
            }
          : { maximumFractionDigits: 2 }
      ) +
      " " +
      unit
    )
  }
  const distance = (n: number) => fmt(n / factor.height, units.height)
  const summary =
    result && result.time > 0
      ? {
          range: distance(result.range),
          peak: distance(result.peak),
          time: fmt(result.time, "s"),
          landing: fmt(result.landing / factor.speed, units.speed),
        }
      : null
  function line(label: string, value: string) {
    return (
      label +
      " — " +
      (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
  }
  const copy = summary
    ? [
        ...fields.map((k) =>
          line(m[k], values[k].text.trim() + " " + units[k])
        ),
        ...rows.map((k) => line(m[k], summary[k])),
        m.model,
      ].join("\n")
    : ""
  function field(k: Field) {
    return (
      <div key={k} className="grid min-w-0 gap-2">
        <Label htmlFor={id + k} className="block leading-snug">
          {m[k]} <bdi className="sr-only">({units[k]})</bdi>
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + k}
            dir="ltr"
            autoComplete="off"
            inputMode={k === "angle" ? "text" : "decimal"}
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={values[k].text}
            aria-invalid={invalid[k]}
            aria-describedby={
              invalid[k]
                ? id + k + "error"
                : k === "angle"
                  ? id + "hint"
                  : undefined
            }
            onChange={(e) =>
              setInput({
                ...input,
                [k]: {
                  text: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  factor: factor[k],
                },
              })
            }
          />
          {k === "angle" ? (
            <span className="grid w-24 shrink-0 place-items-center rounded-lg bg-muted">
              °
            </span>
          ) : (
            <select
              aria-label={k === "speed" ? m.speedUnit : m.lengthUnit}
              dir="ltr"
              className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              value={units[k]}
              onChange={(e) => setUnits({ ...units, [k]: e.target.value })}
            >
              {Object.keys(factors[k]).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          )}
        </div>
        {invalid[k] && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[`${k}Error`]}
          </p>
        )}
        {k === "angle" && (
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        )}
      </div>
    )
  }
  const fraction = point / 100
  const pos = result && position(result, fraction)
  const elapsed = pos ? fmt(pos.at, "s") : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.setup}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setInput(example)
              setUnits(initial)
              setPoint(50)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {fields.map(field)}
        <p className="border-t pt-3 text-sm text-muted-foreground">{m.model}</p>
      </div>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <div aria-live="polite">
          {summary ? (
            <dl className="grid grid-cols-2 gap-3">
              {rows.map((k) => (
                <div
                  key={k}
                  className="row-span-2 grid grid-rows-subgrid gap-1 rounded-lg bg-muted/60 p-3"
                >
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd
                    dir="ltr"
                    className="text-lg font-semibold tabular-nums sm:text-xl"
                  >
                    {summary[k]}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {result ? m.ground : error ? "—" : m.empty}
            </p>
          )}
        </div>
        {result && pos && summary && (
          <>
            <h3 className="font-medium">{m.path}</h3>
            <Graph data={result} fraction={fraction} y={pos.y} />
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>{m.at}</span>
              <bdi dir="ltr" className="font-medium tabular-nums">
                {elapsed}
              </bdi>
            </div>
            <Slider
              dir="ltr"
              className="h-6"
              value={[point]}
              onValueChange={([value]) => setPoint(value!)}
              aria-label={m.at}
              aria-valuetext={elapsed}
            />
            <dl className="flex flex-wrap justify-between gap-2 text-sm">
              {(["x", "y"] as const).map((k) => (
                <div key={k} className="flex flex-wrap gap-2">
                  <dt className="text-muted-foreground">{m[k]}</dt>
                  <dd dir="ltr" className="font-medium tabular-nums">
                    {distance(pos[k])}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted-foreground">{m.scale}</p>
          </>
        )}
      </section>
    </div>
  )
}
