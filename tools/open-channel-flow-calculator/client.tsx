import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  convert,
  example,
  format,
  sectionFields,
  type Field,
  type Target,
  type Unit,
} from "./core/flow"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

function Section({
  width,
  top,
  depth,
}: {
  width: number
  top: number
  depth: number
}) {
  const scale = Math.min(260 / top, 98 / depth)
  const x = (top * scale) / 2,
    b = (width * scale) / 2,
    y = depth * scale
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 124"
      className="mx-auto w-full max-w-sm"
    >
      <g transform={`translate(150 ${(124 - y) / 2})`}>
        <path
          d={`M${-x} 0 L${-b} ${y} H${b} L${x} 0`}
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          className="fill-sky-400/25 text-muted-foreground"
        />
        <path
          d={`M${-x} 0 H${x}`}
          stroke="currentColor"
          strokeWidth="2"
          className="text-sky-600 dark:text-sky-400"
        />
        <path d={`M0 0 V${y}`} stroke="currentColor" strokeDasharray="4 3" />
      </g>
    </svg>
  )
}
export default function OpenChannelFlowCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [target, setTarget] = useState<Target>("flow")
  const [unit, setUnit] = useState<Unit>("m")
  const [input, setInput] = useState(() => example(lang))
  const { invalid, error, result } = calculate(input, target, unit, lang)
  const flowUnit = unit + "³/s"
  const forFlow = target === "flow"
  const heading = forFlow ? m.flow : m.normal
  const source = forFlow ? "depth" : "flow"
  const suffix = {
    width: unit,
    side: "",
    depth: unit,
    flow: flowUnit,
    grade: "%",
    roughness: "",
  }
  const hints: Partial<Record<Field, string>> = {
    side: m.sideHint,
    grade: m.gradeHint.replace(
      /(\d+) \{unit\}/g,
      "\u2066$1 " + unit + "\u2069"
    ),
  }
  const output =
    result &&
    ([
      [
        heading,
        format(result[target], lang) + " " + (forFlow ? flowUnit : unit),
      ],
      [m.velocity, format(result.velocity, lang) + " " + unit + "/s"],
      [m.area, format(result.area, lang) + " " + unit + "²"],
      [m.perimeter, format(result.perimeter, lang) + " " + unit],
      [m.radius, format(result.radius, lang) + " " + unit],
      [m.top, format(result.top, lang) + " " + unit],
    ] as const)
  const line = (label: string, value: string) =>
    label + " · \u2066" + value + "\u2069"
  const copy =
    output &&
    [
      ...([source, ...sectionFields] as const).map((k) =>
        line(m[k], (input[k].trim() + " " + suffix[k]).trim())
      ),
      ...output.map(([label, value]) => line(label, value)),
      m.note,
    ].join("\n")
  function field(key: Field) {
    const hint = hints[key]
    const bad = invalid === key
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]} {suffix[key] && <bdi dir="ltr">({suffix[key]})</bdi>}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 min-w-0 md:text-base"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={bad}
          aria-describedby={
            bad ? id + "error" : hint ? id + key + "hint" : undefined
          }
        />
        {bad && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        {hint && (
          <p id={id + key + "hint"} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["flow", "depth"] as const).map((k) => (
            <Button
              key={k}
              className={action}
              variant={target === k ? "default" : "ghost"}
              aria-pressed={target === k}
              onClick={() => {
                if (k === target) return
                if (result)
                  setInput({
                    ...input,
                    [target]: format(result[target], lang, 12),
                  })
                setTarget(k)
              }}
            >
              {k === "flow" ? m.flowMode : m.depthMode}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto] items-start gap-3">
          {field(source)}
          <div className="grid gap-1.5">
            <Label htmlFor={id + "unit"} className="leading-snug">
              {m.units}
            </Label>
            <select
              dir="ltr"
              id={id + "unit"}
              value={unit}
              className="h-11 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              onChange={(e) => {
                const next = e.target.value as Unit
                setInput(convert(input, unit, next, lang))
                setUnit(next)
              }}
            >
              <option value="m">m · m³/s</option>
              <option value="ft">ft · ft³/s</option>
            </select>
          </div>
        </div>
        {sectionFields.map(field)}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setInput(example(lang))
              setUnit("m")
              setTarget("flow")
            }}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() =>
              setInput({
                width: "",
                side: "",
                flow: "",
                depth: "",
                grade: "",
                roughness: "",
              })
            }
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{heading}</h2>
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
          {output ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {output[0][1]}
              </bdi>
              <Section {...result} />
              <dl>
                {output.slice(1).map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap justify-between gap-x-2 border-t py-2.5"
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
              {invalid ? "—" : error && m[error]}
            </p>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
