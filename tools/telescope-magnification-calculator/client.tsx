import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Inputs } from "./optics"
import type english from "./messages/en.json"
export type Messages = typeof english

const empty = {
  scope: "",
  eyepiece: "",
  factor: "",
  aperture: "",
  apparent: "",
}
const example = {
  scope: "1200",
  eyepiece: "10",
  factor: "",
  aperture: "200",
  apparent: "60",
}
const action = "h-auto min-h-11 whitespace-normal min-w-0"

export default function TelescopeMagnificationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState<Inputs>(empty)
  const filled = Object.values(inputs).some(Boolean)
  const { errors, result } = calculate(inputs, lang)
  const format = (n: number) =>
    n.toLocaleString(
      lang,
      n < 0.1 ? { maximumSignificantDigits: 3 } : { maximumFractionDigits: 2 }
    )
  const power = result && format(result.power) + "×"
  const rows = []
  if (result?.pupil) rows.push([m.pupil, format(result.pupil) + " mm"])
  if (result?.field) rows.push([m.field, "≈ " + format(result.field) + "°"])
  const copy = [[m.power, power], ...rows]
    .map((row) => row.join(": "))
    .join("\n")
  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <Label className="block leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          required={key === "scope" || key === "eyepiece"}
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          className="h-11 md:text-base"
          value={inputs[key]}
          placeholder={key === "factor" ? "1" : example[key]}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? id + key + "Error"
              : key === "factor"
                ? id + "Hint"
                : undefined
          }
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
        <p
          aria-live="polite"
          className="text-sm text-destructive empty:sr-only"
          id={id + key + "Error"}
        >
          {error && m[error]}
        </p>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"
      >
        {field("scope")}
        {field("eyepiece")}
        <Button
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() => {
            setInputs(filled ? empty : example)
            document.getElementById(id + "scope")?.focus()
          }}
        >
          {filled ? <Eraser /> : <BookOpen />}
          {filled ? m.clear : m.example}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-5 md:col-start-2 md:row-span-2 md:row-start-1">
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          <h2 className="font-medium">{m.power}</h2>
          {power ? (
            <strong className="text-3xl">
              <bdi dir="ltr">{power}</bdi>
            </strong>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
          {rows.length > 0 && (
            <dl className="grid gap-3 border-t pt-4">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-medium">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {rows.length === 0 && (
            <p className="text-sm text-muted-foreground">{m.more}</p>
          )}
        </div>
        {result && !Object.keys(errors).length && (
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5 md:col-start-1"
      >
        <legend className="px-2 text-sm font-medium">{m.optional}</legend>
        {field("factor")}
        <p id={id + "Hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {field("aperture")}
        {field("apparent")}
      </fieldset>
    </div>
  )
}
