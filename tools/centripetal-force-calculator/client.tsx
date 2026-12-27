import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  format,
  units,
  type Field,
  type Selection,
} from "./core/motion"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const initial: Selection = { radius: "m", speed: "m/s", mass: "kg" }
const fields = ["radius", "speed", "mass"] as const
const labels = {
  force: "N",
  acceleration: "m/s²",
  linear: "m/s",
  angular: "rad/s",
  rpm: "rpm",
  period: "s",
}

const metrics = Object.keys(labels) as (keyof typeof labels)[]

export default function CentripetalForceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const defaults = { radius: format(0.5, lang), speed: "3", mass: "2" }
  const [input, setInput] = useState(defaults)
  const [unit, setUnit] = useState(initial)
  const { result, errors, limit } = calculate(input, unit, lang)
  const rows = metrics.map((k) => {
    if (!result || result[k] === undefined) return { k, text: "" }
    let text = format(result[k], lang) + " " + labels[k]
    if (k === "acceleration")
      text += " (" + format(result.gravity, lang) + " g)"
    return { k, text }
  })
  const copy = rows
    .filter((row) => row.text)
    .map(
      ({ k, text }) =>
        m[k] +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
    )
    .join("\n")
  function field(k: Field) {
    return (
      <div className="grid min-w-0 gap-1.5" key={k}>
        <Label htmlFor={id + k}>{m[k]}</Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + k}
            required={k !== "mass"}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={!!errors[k]}
            aria-describedby={
              id + k + "unit" + (errors[k] ? " " + id + k + "error" : "")
            }
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          <span className="sr-only" id={id + k + "unit"}>
            {unit[k]}
          </span>
          <select
            dir="ltr"
            className="h-11 w-24 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            aria-label={m[`${k}Unit`]}
            value={unit[k]}
            onChange={(e) => setUnit({ ...unit, [k]: e.target.value })}
          >
            {Object.keys(units[k]).map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        {errors[k] && (
          <p
            role="alert"
            id={id + k + "error"}
            className="text-sm text-destructive"
          >
            {m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {fields.map(field)}
        <Button
          variant="ghost"
          size="sm"
          className={action + " justify-self-start"}
          onClick={() => {
            setInput(defaults)
            setUnit(initial)
            document.getElementById(id + "radius")?.focus()
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className="grid min-w-0 gap-4 tabular-nums">
          <dl className="grid min-w-0 gap-3">
            {rows.map(({ k, text }) => (
              <div
                key={k}
                aria-live={
                  k === "force" || k === "acceleration" ? "polite" : undefined
                }
                aria-atomic="true"
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
              >
                <dt className="text-sm font-medium">{m[k]}</dt>
                <dd>
                  {k === "force" && result && !text ? (
                    <span className="text-sm text-muted-foreground">
                      {m.addMass}
                    </span>
                  ) : (
                    <bdi
                      dir="ltr"
                      className={
                        k === "force"
                          ? "text-2xl font-semibold"
                          : "text-lg font-medium"
                      }
                    >
                      {text || "—"}
                    </bdi>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {limit ? (
            <p role="alert" className="text-sm text-destructive">
              {m.limit}
            </p>
          ) : (
            !result &&
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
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
