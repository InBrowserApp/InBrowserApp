/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  fields,
  initial,
  units,
  type Method,
  type Field,
} from "./core/impulse"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const defaults = { input: example, unit: initial }
const labels = {
  impulse: "N·s",
  change: "kg·m/s",
  start: "kg·m/s",
  end: "kg·m/s",
  average: "N",
}
const metrics = {
  motion: ["impulse", "start", "end", "average"],
  push: ["impulse", "change"],
} as const
export default function ImpulseCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [method, setMethod] = useState<Method>("motion")
  const motion = useState(defaults)
  const push = useState(defaults)
  const [{ input, unit }, setDraft] = method === "motion" ? motion : push
  const { result, errors } = calculate(input, unit, method, lang)
  const closeMomenta =
    result?.start &&
    result.end &&
    !result.impulse.isZero() &&
    result.start.toSD(9).eq(result.end.toSD(9))
  const rows = metrics[method].map((k) => {
    const value = result?.[k === "change" ? "impulse" : k]
    if (!value) return { k, text: "" }
    const n = value.abs()
    const text = new Intl.NumberFormat(lang, {
      maximumSignificantDigits:
        closeMomenta && (k === "start" || k === "end") ? 21 : 9,
      useGrouping: false,
      notation:
        n.gte(1e10) || (!n.isZero() && n.lt(1e-5)) ? "scientific" : "standard",
    }).format(value.toFixed() as `${number}`)
    return { k, text: text + " " + labels[k] }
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
        <Label htmlFor={id + k}>
          {k === "time" && method === "motion" ? m.optional : m[k]}
        </Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + k}
            required={k !== "time" || method === "push"}
            dir="ltr"
            inputMode={k === "mass" || k === "time" ? "decimal" : "text"}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={!!errors[k]}
            aria-describedby={
              id + k + "unit" + (errors[k] ? " " + id + k + "error" : "")
            }
            value={input[k]}
            onChange={(e) =>
              setDraft({
                unit,
                input: {
                  ...input,
                  [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                },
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
            onChange={(e) =>
              setDraft({ input, unit: { ...unit, [k]: e.target.value } })
            }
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
            {m[errors[k]]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "method"}>{m.method}</Label>
          <select
            id={id + "method"}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
          >
            <option value="motion">{m.motion}</option>
            <option value="push">{m.push}</option>
          </select>
        </div>
        {fields[method].map(field)}
        <p className="text-sm text-muted-foreground">{m.sign}</p>
        <Button
          variant="ghost"
          size="sm"
          className={action + " justify-self-start"}
          onClick={() => {
            setDraft(defaults)
            document.getElementById(id + fields[method][0])?.focus()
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
                  k === "impulse" || k === "average" ? "polite" : undefined
                }
                aria-atomic="true"
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
              >
                <dt className="text-sm font-medium">{m[k]}</dt>
                <dd>
                  {k === "average" && result && !text ? (
                    <span className="text-sm text-muted-foreground">
                      {m.addTime}
                    </span>
                  ) : (
                    <bdi
                      dir="ltr"
                      className={
                        k === "impulse"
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
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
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
