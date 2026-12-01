import { useId, useState } from "react"
import type { Decimal } from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight } from "@workspace/ui/icons"

import { calculateChange } from "./core/change"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

function formatChange(
  lang: string,
  value: Decimal,
  style: "decimal" | "percent"
) {
  const isPercent = style === "percent"
  const scaled = isPercent ? value.times(100) : value
  const magnitude = scaled.abs()
  if (!Number.isFinite(scaled.toNumber())) {
    return (
      (value.gt(0) ? "+" : "") +
      scaled.toExponential(5) +
      (isPercent ? "%" : "")
    )
  }

  const scientific =
    magnitude.gte("1e15") || (!magnitude.isZero() && magnitude.lt("1e-6"))
  const options: Intl.NumberFormatOptions = scientific
    ? { notation: "scientific", maximumSignificantDigits: 6 }
    : { maximumFractionDigits: 6 }
  const format = new Intl.NumberFormat(lang, {
    style,
    signDisplay: "exceptZero",
    ...options,
  })
  // Pass a decimal string so that Intl does not round through binary floating point.
  return (format.format as (value: string | number) => string)(value.toString())
}

export default function PercentageChangeCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [inputs, setInputs] = useState(() => {
    const format = new Intl.NumberFormat(lang, { useGrouping: false })
    return { starting: format.format(100), ending: format.format(125) }
  })
  const parse = (input: string) => {
    const normalized = input.replaceAll("−", "-")
    const signOnly = /^[\s\p{Bidi_Control}]*[+-][\s\p{Bidi_Control}]*$/u.test(
      normalized
    )
    return parseDecimalText(signOnly ? "" : normalized, lang)
  }
  const starting = parse(inputs.starting)
  const ending = parse(inputs.ending)
  const result =
    starting.kind === "valid" && ending.kind === "valid"
      ? calculateChange(starting.value, ending.value)
      : null
  const percentage = result?.ratio
    ? formatChange(lang, result.ratio, "percent")
    : null
  const fields = [
    { key: "starting", error: starting.kind === "invalid" },
    { key: "ending", error: ending.kind === "invalid" },
  ] as const

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="grid min-w-0 justify-items-start gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          {fields.map(({ key, error }) => {
            const fieldId = id + "-" + key
            return (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
              >
                <Label htmlFor={fieldId}>{messages[key]}</Label>
                <div className="grid gap-2">
                  <div className="flex gap-2">
                    <Input
                      id={fieldId}
                      className="h-11"
                      dir="ltr"
                      inputMode="decimal"
                      value={inputs[key]}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? fieldId + "-error" : undefined}
                      onChange={(event) => {
                        const value = event.currentTarget.value
                        setInputs((previous) => ({ ...previous, [key]: value }))
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="hidden size-11 text-lg pointer-coarse:inline-flex"
                      disabled={!inputs[key].trim()}
                      aria-label={messages.toggleSign.replace(
                        "{field}",
                        messages[key]
                      )}
                      onClick={() =>
                        setInputs((previous) => ({
                          ...previous,
                          [key]: previous[key].replace(
                            /^([\s\p{Bidi_Control}]*)([+−-]?)/u,
                            (_match, prefix: string, sign: string) =>
                              prefix + (sign === "-" || sign === "−" ? "" : "-")
                          ),
                        }))
                      }
                    >
                      <span aria-hidden="true">±</span>
                    </Button>
                  </div>
                  {error && (
                    <p
                      id={fieldId + "-error"}
                      className="text-sm text-destructive"
                    >
                      {messages.invalidNumber}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 max-w-full whitespace-normal"
          onClick={() =>
            setInputs(({ starting, ending }) => ({
              starting: ending,
              ending: starting,
            }))
          }
        >
          <ArrowLeftRight data-icon="inline-start" aria-hidden="true" />
          {messages.swap}
        </Button>
      </div>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <div className="grid min-w-0 gap-3" role="status" aria-atomic="true">
          <div className="grid gap-1">
            <p className="text-sm text-muted-foreground">{messages.result}</p>
            <p className="font-heading text-4xl font-semibold [overflow-wrap:anywhere] tabular-nums">
              <bdi>{percentage ?? "—"}</bdi>
            </p>
          </div>
          {result ? (
            <>
              <span className="max-w-full justify-self-start rounded-full bg-muted px-2.5 py-1 text-sm font-medium [overflow-wrap:anywhere]">
                {messages[result.direction]}
              </span>
              <dl className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t pt-3">
                <dt className="text-sm text-muted-foreground">
                  {messages.difference}
                </dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere] tabular-nums">
                  <bdi>{formatChange(lang, result.difference, "decimal")}</bdi>
                </dd>
              </dl>
              {percentage === null && (
                <p className="text-sm text-muted-foreground">
                  {messages.zeroBase}
                </p>
              )}
              {result.negativeBase && (
                <p className="text-sm text-muted-foreground">
                  {messages.negativeBase}
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {messages.emptyResult}
            </p>
          )}
        </div>
        {percentage && (
          <ToolCopyButton
            key={percentage}
            value={percentage}
            copyLabel={messages.copyPercentage}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            className="min-h-11 max-w-full justify-self-start whitespace-normal"
          />
        )}
      </div>
    </div>
  )
}
