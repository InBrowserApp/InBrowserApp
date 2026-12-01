import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"

import {
  estimateSampleSize,
  readPercentage,
  readPopulation,
} from "./core/sample-size"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const fields = ["confidence", "margin", "proportion", "population"] as const
type Field = (typeof fields)[number]
const initial = {
  confidence: "95",
  margin: "5",
  proportion: "50",
  population: "",
}

export default function SurveySampleSizeCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [inputs, setInputs] = useState(initial)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const number = new Intl.NumberFormat(lang)
  const confidence = readPercentage(inputs.confidence, lang)
  const margin = readPercentage(inputs.margin, lang)
  const proportion = readPercentage(inputs.proportion, lang)
  const population = readPopulation(inputs.population, lang)
  const valid =
    confidence !== null &&
    margin !== null &&
    proportion !== null &&
    population !== undefined
  const sample = valid
    ? estimateSampleSize({ confidence, margin, proportion, population })
    : null
  const invalid = {
    confidence: confidence === null,
    margin: margin === null,
    proportion: proportion === null,
    population: population === undefined,
  }

  function fieldInput(field: Field) {
    const key = id + "-" + field
    const isPopulation = field === "population"
    const error = touched[field] && invalid[field]
    return (
      <div
        key={field}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-2"
      >
        <Label htmlFor={key} className="[overflow-wrap:anywhere] hyphens-auto">
          {messages[field]}
        </Label>
        <Input
          id={key}
          className="h-11 font-mono"
          dir="ltr"
          inputMode={isPopulation ? "numeric" : "decimal"}
          value={inputs[field]}
          aria-invalid={error || undefined}
          aria-describedby={
            error ? key + "-error" : isPopulation ? id + "-hint" : undefined
          }
          onBlur={() =>
            setTouched((current) => ({ ...current, [field]: true }))
          }
          onChange={(event) =>
            setInputs({ ...inputs, [field]: event.currentTarget.value })
          }
        />
        {error && (
          <p id={key + "-error"} className="text-sm text-destructive">
            {isPopulation
              ? messages.invalidPopulation
              : messages.invalidPercentage}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-6">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="min-h-10 max-w-full justify-self-end whitespace-normal"
          onClick={() => {
            setInputs({ ...initial, population: number.format(1000) })
            setTouched({})
          }}
        >
          <RotateCcw data-icon="inline-start" aria-hidden="true" />
          {messages.example}
        </Button>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map(fieldInput)}
        </div>
        <p id={id + "-hint"} className="text-sm text-muted-foreground">
          {messages.populationHint}
        </p>
      </div>

      <section
        aria-labelledby={id + "-result"}
        className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:gap-4 sm:p-6"
      >
        <h2 id={id + "-result"} className="font-medium">
          {messages.required}
        </h2>
        <div aria-live="polite" className="grid min-w-0 gap-3">
          {sample ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="grid min-w-0 gap-1">
                  <bdi className="font-heading text-3xl font-semibold [overflow-wrap:anywhere] tabular-nums sm:text-4xl">
                    {number.format(sample.required)}
                  </bdi>
                  <span className="text-sm text-muted-foreground">
                    {messages.responses}
                  </span>
                </p>
                <ToolCopyButton
                  value={String(sample.required)}
                  ariaLabel={messages.copy}
                  copyLabel={messages.copy}
                  copiedLabel={messages.copied}
                  failedLabel={messages.copyFailed}
                  size="icon-sm"
                  className="size-11 sm:w-auto sm:gap-1.5 sm:px-3 sm:[&_span]:not-sr-only"
                />
              </div>
              {population !== null &&
                sample.large !== null &&
                sample.large !== sample.required && (
                  <dl className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-3 text-sm">
                    <dt className="text-muted-foreground">
                      {messages.largePopulation}
                    </dt>
                    <dd className="font-medium tabular-nums">
                      {number.format(sample.large)}
                    </dd>
                  </dl>
                )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {valid ? messages.outOfRange : messages.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
