import { useRef, useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { BodyMeasurementFields } from "@workspace/ui/components/tool/body-measurement-fields"
import { blank, example } from "@workspace/body-measurements"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/bsa"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function BodySurfaceAreaCalculator({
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
  const measurements = calculate(input, lang)
  const { result } = measurements
  const empty = !input.height && !input.inches && !input.weight
  const rows = result ? Object.entries(result) : []
  const copy = result
    ? [
        m.result,
        ...rows.map(
          ([label, value]) => "\u2066" + label + "  " + value + " m²\u2069"
        ),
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
              set(empty ? example : blank)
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
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <dl className="grid gap-2">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-4 py-3"
                >
                  <dt dir="ltr" className="font-medium">
                    {label}
                  </dt>
                  <dd dir="ltr" className="text-2xl font-semibold tabular-nums">
                    {value} <span className="text-base">m²</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="rounded-lg bg-muted p-4 text-center text-sm text-muted-foreground">
              {Object.keys(measurements.errors).length ? "—" : m.empty}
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
