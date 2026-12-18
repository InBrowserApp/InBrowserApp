import { useRef, useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { BodyMeasurementFields } from "@workspace/ui/components/tool/body-measurement-fields"
import { blank, example } from "@workspace/body-measurements"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, categories } from "./core/bmi"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function BmiCalculator({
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
  const split = (18.5).toLocaleString(lang)
  const ranges = {
    under: "< " + split,
    healthy: split + " ≤ " + m.index + " < 25",
    over: "25 ≤ " + m.index + " < 30",
    obesity: "≥ 30",
  }
  const copy = result
    ? [
        m.result + " \u2066" + result.value + " kg/m²\u2069",
        m.categories + " · " + m[result.category],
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
        <div aria-live="polite" className="rounded-lg bg-muted p-4 text-center">
          {result ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {result.value} <span className="text-base">kg/m²</span>
              </bdi>
              <span className="mt-1 block text-sm font-medium">
                {" "}
                {m[result.category]}
              </span>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <div className="grid gap-2">
          <h3 className="text-sm font-medium">{m.categories}</h3>
          <dl className="text-sm">
            {categories.map((k) => (
              <div
                key={k}
                className={
                  "flex flex-wrap items-baseline justify-between gap-2 rounded-md px-2 py-2 " +
                  (result?.category === k
                    ? "bg-muted font-semibold"
                    : "text-muted-foreground")
                }
              >
                <dt>{m[k]}</dt>
                <dd dir="ltr" className="tabular-nums">
                  {ranges[k]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
