import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  changeUnit,
  displayInput,
  fields,
  initial,
  type Method,
  type Field,
} from "./core/jump"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"

export default function VerticalJumpCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [method, setMethod] = useState<Method>("frames")
  const [input, setInput] = useState(initial)
  const { result: r, errors, limit } = calculate(method, input, lang)
  function fmt(n: number, digits = 2) {
    // Remove binary conversion noise at decimal ties before display rounding.
    return Number(n.toPrecision(12)).toLocaleString(
      lang,
      n > 0 && n < 0.01
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: digits }
    )
  }
  const rows = [
    {
      label: m.height,
      text: r ? fmt(r.cm) + " cm · " + fmt(r.inches) + " in" : "",
    },
  ]
  if (method !== "reach")
    rows.push(
      { label: m.time, text: r?.seconds ? fmt(r.seconds, 4) + " s" : "" },
      { label: m.speed, text: r?.speed ? fmt(r.speed, 3) + " m/s" : "" }
    )
  if (method === "frames")
    rows.push({
      label: m.range,
      text: r?.range ? r.range.map((n) => fmt(n)).join("–") + " cm" : "",
    })
  const copy = r
    ? [
        m[method],
        ...rows.map(
          ({ label, text }) =>
            label +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        ),
      ].join("\n")
    : ""
  function unit(k: "unit" | "timeUnit") {
    return (
      <select
        dir="ltr"
        className={selectClass + " w-20"}
        aria-label={m[k]}
        value={input[k]}
        onChange={(e) => setInput(changeUnit(input, k, e.target.value, lang))}
      >
        {(k === "unit" ? ["cm", "in"] : ["ms", "s"]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  function field(k: Field) {
    const error = errors[k]
    return (
      <div key={k} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + k}>
          {m[k]}
          {k === "time" && <span className="sr-only"> ({input.timeUnit})</span>}
          {method === "reach" && " (" + input.unit + ")"}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + k}
            required
            dir="ltr"
            inputMode={k === "start" || k === "end" ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={!!error}
            aria-describedby={
              error ? id + k + "error" : k === "fps" ? id + "hint" : undefined
            }
            value={displayInput(input, k, lang)}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {k === "time" && unit("timeUnit")}
        </div>
        {error && (
          <p
            id={id + k + "error"}
            role="alert"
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
        <div className="grid min-w-0 gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id}>{m.method}</Label>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                setInput(initial)
                setMethod("frames")
                document.getElementById(id)?.focus()
              }}
            >
              <RotateCcw />
              {m.reset}
            </Button>
          </div>
          <select
            id={id}
            className={selectClass}
            value={method}
            onChange={(e) => setMethod(e.target.value as Method)}
          >
            {(Object.keys(fields) as Method[]).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {method === "reach" && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium">{m.unit}</span>
            {unit("unit")}
          </div>
        )}
        {fields[method].map(field)}
        {method === "frames" && (
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <dl className="grid min-w-0 gap-3 tabular-nums">
          {rows.map(({ label, text }, i) => (
            <div
              key={label}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
              aria-live={i === 0 ? "polite" : undefined}
              aria-atomic="true"
            >
              <dt className="text-sm font-medium">{label}</dt>
              <dd>
                <bdi
                  dir="ltr"
                  className={
                    i === 0 ? "text-xl font-semibold" : "text-base font-medium"
                  }
                >
                  {text || "—"}
                </bdi>
              </dd>
            </div>
          ))}
        </dl>
        {limit ? (
          <p role="alert" className="text-sm text-destructive">
            {m.limit}
          </p>
        ) : (
          !r &&
          !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
        {method !== "reach" && (
          <p className="text-sm text-muted-foreground">{m.posture}</p>
        )}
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
