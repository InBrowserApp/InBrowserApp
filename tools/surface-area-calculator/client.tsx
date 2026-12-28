import { useState } from "react"
import { lengths, type Measurement } from "@workspace/solid-dimensions"
import {
  SolidFields,
  useSolidInput,
} from "@workspace/ui/components/tool/solid-fields"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { calculate, formulas, measurements } from "./core/area"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function SurfaceAreaCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const state = useSolidInput("cylinder", "12")
  const { shape, round, input, ready } = state
  const [unit, setUnit] = useState<Measurement["unit"]>("cm")
  const { fields, errors, areas } = calculate(shape, round, input, lang)
  const rows = areas ? measurements(areas, unit, lang) : []
  const sloped = shape === "cone" || shape === "pyramid"
  const copy = areas
    ? [
        m[shape],
        ...rows.map(
          ({ key, text }) =>
            m[key] +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <SolidFields
        lang={lang}
        messages={m}
        state={state}
        fields={fields}
        errors={errors}
        showSlant={sloped}
        hint={sloped ? m.hint : undefined}
      />
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.total}</h2>
          <select
            aria-label={m.areaUnit}
            dir="ltr"
            disabled={!ready}
            className="h-11 rounded-md border border-input bg-background px-3"
            value={unit}
            onChange={(e) =>
              setUnit(e.currentTarget.value as Measurement["unit"])
            }
          >
            {Object.keys(lengths).map((k) => (
              <option key={k} value={k}>
                {k}²
              </option>
            ))}
          </select>
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {areas ? (
            <dl className="divide-y">
              {rows.map(({ key, text }) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <dt
                    className={
                      key === "total"
                        ? "sr-only"
                        : "text-sm text-muted-foreground"
                    }
                  >
                    {m[key]}
                  </dt>
                  <dd
                    className={
                      key === "total"
                        ? "text-2xl font-semibold"
                        : "font-semibold"
                    }
                    dir="ltr"
                  >
                    {text}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {errors.length ? "—" : m.empty}
            </p>
          )}
        </div>
        <div
          className="grid gap-1 rounded-lg bg-muted p-4 text-center"
          dir="ltr"
        >
          <span className="text-lg">A = {formulas[shape]}</span>
          {sloped && (
            <span>
              s = {shape === "cone" ? "√(r² + h²)" : "√((a/2)² + h²)"}
            </span>
          )}
          {fields.includes("diameter") && <span>r = d / 2</span>}
        </div>
        <ToolCopyButton
          key={copy}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
          value={copy}
          disabled={!ready || !areas}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
