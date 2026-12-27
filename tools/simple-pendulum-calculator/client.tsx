import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  format,
  knowns,
  units,
  type Known,
  type Unit,
  type Inputs,
} from "./core/pendulum"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const metrics = ["period", "frequency", "length", "half", "increase"] as const

export default function PendulumCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const defaults = { value: "1", gravity: format(9.80665, lang), angle: "" }
  const [input, setInput] = useState<Inputs>(defaults)
  const [known, setKnown] = useState<Known>("length")
  const [unit, setUnit] = useState<Unit>("m")
  const { result, errors, limit } = calculate(known, input, unit, lang)
  const labels = {
    length: unit,
    period: "s",
    frequency: "Hz",
    gravity: "m/s²",
    angle: "°",
    half: "s",
  }
  function display(k: keyof typeof labels | "increase") {
    if (!result) return "—"
    if (k === "increase")
      return (result.increase / 100).toLocaleString(lang, {
        style: "percent",
        maximumSignificantDigits: 9,
      })
    return format(result[k], lang) + (k === "angle" ? "" : " ") + labels[k]
  }
  const copy = result
    ? ([...metrics, "gravity", "angle"] as const)
        .map((k) => {
          const s = display(k)
          return (
            m[k] +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s)
          )
        })
        .join("\n")
    : ""
  const lengthUnit = (
    <select
      disabled={!ready}
      className={selectClass + " w-20"}
      dir="ltr"
      value={unit}
      aria-label={m.unit}
      onChange={(e) => setUnit(e.target.value as Unit)}
    >
      {Object.keys(units).map((u) => (
        <option key={u}>{u}</option>
      ))}
    </select>
  )
  function field(key: keyof Inputs) {
    const error = errors[key]
    const label = key === "value" ? known : key
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key}>{m[label]}</Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + key}
            required={key !== "angle"}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={!!error}
            aria-describedby={
              id +
              key +
              "unit" +
              (key === "angle" ? " " + id + "hint" : "") +
              (error ? " " + id + key + "error" : "")
            }
            value={
              typeof input[key] === "number"
                ? format(input[key], lang)
                : input[key]
            }
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          <span
            id={id + key + "unit"}
            dir="ltr"
            className={label === "length" ? "sr-only" : "w-20 text-center"}
          >
            {labels[label]}
          </span>
          {label === "length" && lengthUnit}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id}>{m.known}</Label>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                setInput(defaults)
                setUnit("m")
                setKnown("length")
                document.getElementById(id + "value")?.focus()
              }}
            >
              <RotateCcw />
              {m.reset}
            </Button>
          </div>
          <select
            id={id}
            value={known}
            className={selectClass}
            onChange={(e) => {
              const next = e.target.value as Known
              setInput({
                ...input,
                value: result?.[next] ?? "",
              })
              setKnown(next)
            }}
          >
            {knowns.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {field("value")}
        {field("gravity")}
        {field("angle")}
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div
          role="status"
          aria-atomic="false"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          <dl className="grid min-w-0 gap-3">
            {metrics.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
              >
                <dt className="text-sm font-medium">{m[k]}</dt>
                <dd className="flex flex-wrap items-center gap-2">
                  <bdi
                    dir="ltr"
                    className={
                      k === "period"
                        ? "text-2xl font-semibold"
                        : "text-lg font-medium"
                    }
                  >
                    {result && k === "length" && known !== "length"
                      ? format(result.length, lang)
                      : display(k)}
                  </bdi>
                  {k === "length" && known !== "length" && lengthUnit}
                </dd>
              </div>
            ))}
          </dl>
          {limit ? (
            <p className="text-sm text-destructive">{m.limit}</p>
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
