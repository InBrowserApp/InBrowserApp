import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  formula,
  type Units,
  units,
  type Field,
  type Values,
} from "./core/torque"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { torque: "40", force: "160", distance: "25", angle: "90" }
const defaults = { torque: "N·m", force: "N", distance: "cm" }
function Diagram({ angle }: { angle: number }) {
  const radians = (angle * Math.PI) / 180
  const x = Math.cos(radians),
    y = -Math.sin(radians)
  const dx = 120 * y * y,
    dy = -120 * x * y
  return (
    <svg
      aria-hidden="true"
      className="max-h-44 w-full rounded-lg bg-muted/50"
      viewBox="-10 -112 250 185"
      direction="ltr"
    >
      <path
        d="M0 0H120"
        strokeWidth="8"
        strokeLinecap="round"
        className="stroke-muted-foreground"
      />
      <path
        d="M120 0H226"
        className="stroke-muted-foreground"
        strokeDasharray="4 4"
      />
      <path
        d={`M120 0L${dx} ${dy}`}
        className="stroke-sky-700 dark:stroke-sky-400"
        strokeDasharray="4 3"
        strokeWidth="1.5"
      />
      <path
        d={`M0 0L${dx} ${dy}`}
        className="stroke-amber-600 dark:stroke-amber-400"
        fill="none"
        strokeWidth="2"
      />
      <circle
        r="7"
        className="fill-background stroke-foreground"
        strokeWidth="3"
      />
      <text x="60" y={angle < 90 ? -10 : 22} className="fill-foreground">
        r
      </text>
      <g
        transform={`translate(120 0) rotate(${-angle})`}
        className="fill-sky-700 dark:fill-sky-400"
      >
        <rect width="72" height="4" y="-2" />
        <path d="M70 -7L85 0L70 7Z" />
      </g>
      <text
        x={120 + 85 * x}
        y={-10 + 85 * y}
        textAnchor="middle"
        className="fill-sky-700 font-semibold dark:fill-sky-400"
      >
        F
      </text>
      <path
        d={`M146 0A26 26 0 0 0 ${120 + 26 * x} ${26 * y}`}
        className="stroke-sky-700 dark:stroke-sky-400"
        fill="none"
        strokeWidth="2"
      />
      <text
        x="162"
        y="23"
        textAnchor="middle"
        className="fill-foreground text-sm"
      >
        θ
      </text>
    </svg>
  )
}
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
export default function TorqueCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("torque")
  const [input, setInput] = useState<Values>(example)
  const [chosen, setChosen] = useState<Units>(defaults)
  const [outputUnits, setOutputUnits] = useState<Units>(defaults)
  const selected = { ...chosen, [target]: outputUnits[target] }
  const known = fields.filter((k) => k !== target)
  const empty = known.every((k) => !input[k].trim()) && !input.angle.trim()
  const { invalid, error, result, angle, arm } = calculate(
    target,
    input,
    selected,
    lang
  )
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy = result
    ? [
        ...known.map(
          (k) => m[k] + " · " + isolate(input[k].trim() + " " + selected[k])
        ),
        m.angle + " · " + isolate(input.angle.trim() + "°"),
        isolate(formula[target]),
        m[target] + " · " + isolate(result + " " + selected[target]),
        m.arm + " · " + isolate(arm),
      ].join("\n")
    : ""
  function unit(k: Field) {
    return (
      <select
        disabled={!ready}
        dir="ltr"
        className={selectClass + " w-24 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) =>
          k === target
            ? setOutputUnits({ ...outputUnits, [k]: e.target.value })
            : setChosen({ ...chosen, [k]: e.target.value })
        }
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-11 max-w-full whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput(example)
                  setChosen(defaults)
                  setOutputUnits(defaults)
                } else {
                  setInput({ torque: "", force: "", distance: "", angle: "" })
                }
                document.getElementById(id + known[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            className={selectClass}
            id={id}
            value={target}
            onChange={(e) => setTarget(e.target.value as Field)}
          >
            {fields.map((k) => (
              <option value={k} key={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {([...known, "angle"] as const).map((k) => (
          <div key={k} className="grid gap-2">
            <Label htmlFor={id + k}>
              {m[k]}{" "}
              <bdi aria-hidden="true" dir="ltr">
                {{ force: "F", distance: "r", torque: "τ", angle: "θ" }[k]}
              </bdi>
            </Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  id +
                  k +
                  "unit" +
                  (invalid.includes(k) ? " " + id + "error" : "")
                }
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[k]}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span className="sr-only" id={id + k + "unit"}>
                {k === "angle" ? "°" : selected[k]}
              </span>
              {k === "angle" ? (
                <span className="self-center px-2">°</span>
              ) : (
                unit(k)
              )}
            </div>
          </div>
        ))}
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m[target]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output className="text-3xl font-semibold tabular-nums" dir="ltr">
            <span className="sr-only">{m[target]} </span>
            <span>{result ?? "—"}</span>
            {result && <span className="sr-only"> {selected[target]}</span>}
          </output>
          {unit(target)}
        </div>
        <bdi
          className="justify-self-start font-mono text-sm text-muted-foreground"
          dir="ltr"
        >
          {formula[target]}
        </bdi>
        {result && (
          <>
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span className="text-muted-foreground">
                {angle !== null && (
                  <span
                    aria-hidden="true"
                    className="me-2 inline-block h-0.5 w-4 bg-amber-600 align-middle dark:bg-amber-400"
                  />
                )}
                {m.arm}
              </span>
              <bdi dir="ltr" className="font-medium">
                {arm}
              </bdi>
            </div>
            {angle !== null && <Diagram angle={angle} />}
          </>
        )}
        {!result && !error && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
