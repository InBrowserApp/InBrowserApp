import { useId, useRef, useEffect, useState } from "react"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BodyMeasurementFields } from "@workspace/ui/components/tool/body-measurement-fields"
import { blank } from "@workspace/body-measurements"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/ffmi"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function FfmiCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(blank)
  const id = useId()
  const [percent, setPercent] = useState("")
  const measurements = calculate(input, percent, lang)
  const { result, percentError } = measurements
  const empty = !input.height && !input.inches && !input.weight && !percent
  const rows = ["normalized", "ffm", "fm", "fmi"] as const
  const invalid = percentError || Object.keys(measurements.errors).length > 0
  function copyLine(label: string, value: string | null) {
    if (value === null) return label + " " + m.outside
    return (
      label +
      " " +
      (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
  }
  const copy = result
    ? [
        copyLine(m.result, result.value + " kg/m²"),
        ...rows.map((key) => copyLine(m[key], result[key])),
        m.note,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              set(empty ? { ...blank, height: "175", weight: "75" } : blank)
              setPercent(empty ? "20" : "")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <BodyMeasurementFields
          input={input}
          set={set}
          first={first}
          messages={m}
          measurements={measurements}
        />
        <div className="grid gap-2">
          <Label htmlFor={id}>{m.percent}</Label>
          <Input
            id={id}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 font-mono md:text-base"
            value={percent}
            onChange={(e) => setPercent(e.currentTarget.value)}
            aria-invalid={percentError}
            aria-describedby={percentError ? id + "error" : undefined}
          />
          {percentError && (
            <p
              role="alert"
              id={id + "error"}
              className="text-sm text-destructive"
            >
              {m.percentError}
            </p>
          )}
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid gap-3">
          <div className="rounded-lg bg-muted p-4 text-center">
            {result ? (
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {result.value} <span className="text-base">kg/m²</span>
              </bdi>
            ) : (
              <p className="text-sm text-muted-foreground">
                {invalid ? "—" : m.empty}
              </p>
            )}
          </div>
          {result && (
            <dl className="divide-y text-sm">
              {rows.map((key) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-2"
                >
                  <dt className="text-muted-foreground">{m[key]}</dt>
                  <dd
                    dir={result[key] === null ? undefined : "ltr"}
                    className="font-medium tabular-nums"
                  >
                    {result[key] ?? m.outside}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
