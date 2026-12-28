import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  changeUnit,
  display,
  scale,
  advanced,
  initial,
  type Method,
  type Field,
} from "./core/ride"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"

export default function CyclingPowerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [method, setMethod] = useState<Method>("watts")
  const [input, setInput] = useState(initial)
  const { result: r, errors } = calculate(input, method, lang)
  function format(n: number, unit = "W") {
    const magnitude = Math.abs(n)
    const value = n === 0 ? 0 : Number(n.toPrecision(12))
    return (
      value.toLocaleString(
        lang,
        magnitude >= 1e9 || (magnitude > 0 && magnitude < 0.001)
          ? { notation: "scientific", maximumSignificantDigits: 4 }
          : { maximumFractionDigits: magnitude < 0.01 ? 5 : 2 }
      ) +
      " " +
      unit
    )
  }
  const watts = method === "watts"
  const rows = r
    ? [
        watts
          ? [m.required, format(r.power)]
          : [m.pace, format(r.speed / scale(input, "speed"), input.speedUnit)],
        [m.drag, format(r.drag)],
        [m.tires, format(r.tires)],
        [m.gravity, format(r.gravity)],
        [m.loss, format(r.loss)],
        ...(r.brake > 0 ? [[m.brake, format(r.brake)]] : []),
      ]
    : []
  const note =
    r &&
    (r.brake > 0
      ? m.braking
      : r.speed === 0
        ? m.stopped
        : r.power === 0
          ? m.coast
          : r.gravity < 0 || r.drag < 0
            ? m.note
            : "")
  const copy = [
    ...rows.map(
      ([label, value]) =>
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    ),
    note,
  ]
    .filter(Boolean)
    .join("\n")
  function unit(k: "massUnit" | "speedUnit") {
    return (
      <select
        className={selectClass + " w-24"}
        dir="ltr"
        aria-label={m[k]}
        value={input[k]}
        onChange={(e) => setInput(changeUnit(input, k, e.target.value, lang))}
      >
        {(k === "massUnit" ? ["kg", "lb"] : ["km/h", "mph"]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  const suffix = {
    mass: input.massUnit,
    wind: input.speedUnit,
    speed: input.speedUnit,
    power: "W",
    grade: "%",
    area: "m²",
    rolling: "",
    density: "kg/m³",
    efficiency: "%",
  }
  function field(k: Field) {
    const error = errors[k]
    const signed = k === "wind" || k === "grade"
    const selector =
      k === "mass"
        ? "massUnit"
        : k === "speed" || (!watts && k === "wind")
          ? "speedUnit"
          : null
    return (
      <div key={k} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + k} className="leading-snug">
          {m[k]}
        </Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + k}
            required
            dir="ltr"
            inputMode={signed ? "text" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={!!error}
            aria-describedby={
              id +
              k +
              "unit" +
              (error ? " " + id + k + "error" : signed ? " " + id + "sign" : "")
            }
            value={display(input, k, lang)}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          <bdi
            dir="ltr"
            id={id + k + "unit"}
            className={selector || !suffix[k] ? "sr-only" : "w-24 px-3"}
          >
            {suffix[k]}
          </bdi>
          {selector && unit(selector)}
        </div>
        {error && (
          <p
            className="text-sm text-destructive"
            id={id + k + "error"}
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const problem = advanced.find(
    (k) => errors[k] || input[k].toString().trim() === ""
  )
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "solve"}>{m.solve}</Label>
          <select
            id={id + "solve"}
            className={selectClass + " w-full"}
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
          >
            <option value="watts">{m.watts}</option>
            <option value="velocity">{m.velocity}</option>
          </select>
        </div>
        {field(watts ? "speed" : "power")}
        {field("mass")}
        {field("grade")}
        {field("wind")}
        <p id={id + "sign"} className="text-sm text-muted-foreground">
          {m.sign}
        </p>
        <details className="min-w-0 border-t pt-3">
          <summary className="cursor-pointer text-sm font-medium">
            {m.advanced}
          </summary>
          <div className="mt-3 grid gap-3">{advanced.map(field)}</div>
        </details>
        <Button
          variant="ghost"
          size="sm"
          className={action + " justify-self-start"}
          onClick={() => {
            setInput(initial)
            document.getElementById(id + (watts ? "speed" : "power"))?.focus()
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className="grid min-w-0 gap-3">
          {r ? (
            <dl className="grid min-w-0 gap-3 tabular-nums">
              {rows.map(([label, value], i) => (
                <div
                  key={label}
                  aria-live={i ? "off" : "polite"}
                  className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
                >
                  <dt className="text-sm font-medium">{label}</dt>
                  <dd
                    dir="ltr"
                    className={
                      i ? "text-lg font-medium" : "text-2xl font-semibold"
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {problem
                ? m.advanced + " · " + m[problem]
                : Object.keys(errors).length
                  ? "—"
                  : m.empty}
            </p>
          )}
          <div
            aria-live="polite"
            className="text-sm text-muted-foreground empty:hidden"
          >
            {note}
          </div>
        </div>
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
