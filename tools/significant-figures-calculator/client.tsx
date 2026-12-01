import { useId, useState } from "react"

import { parseDecimalText } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"

import {
  readSignificantNumber,
  roundSignificantFigures,
} from "./core/significant-figures"
import type { RoundingRule } from "./core/significant-figures"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const maximumTarget = 100
const exampleNumber = "0.0045600"
const exampleTarget = "3"

export default function SignificantFiguresCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const decimal = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
  const display = (value: string) => value.replace(".", decimal)
  const [raw, setRaw] = useState(() => display(exampleNumber))
  const [target, setTarget] = useState(exampleTarget)
  const [rule, setRule] = useState<RoundingRule>("halfUp")
  const [numberTouched, setNumberTouched] = useState(false)
  const [targetTouched, setTargetTouched] = useState(false)
  const number = readSignificantNumber(raw, lang)
  const parsedTarget = parseDecimalText(target, lang)
  const targetCount =
    parsedTarget.kind === "valid" && /^\+?\d+$/.test(parsedTarget.value)
      ? Number(parsedTarget.value)
      : 0
  const validTarget = targetCount >= 1 && targetCount <= maximumTarget
  const numberError = numberTouched && number.kind === "invalid"
  const targetError =
    targetTouched && parsedTarget.kind !== "empty" && !validTarget
  const rounded =
    number.kind === "valid" && validTarget
      ? roundSignificantFigures(number.value, targetCount, rule)
      : null

  function loadExample() {
    setRaw(display(exampleNumber))
    setTarget(exampleTarget)
    setRule("halfUp")
    setNumberTouched(false)
    setTargetTouched(false)
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "-number"}>{messages.number}</Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-10 max-w-full whitespace-normal"
              onClick={loadExample}
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              {messages.example}
            </Button>
          </div>
          <Input
            id={id + "-number"}
            dir="ltr"
            className="h-11 font-mono tabular-nums"
            value={raw}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={numberError || undefined}
            aria-describedby={
              id + (numberError ? "-number-error" : "-number-hint")
            }
            onBlur={() => setNumberTouched(true)}
            onChange={(event) => setRaw(event.currentTarget.value)}
          />
          {numberError ? (
            <p id={id + "-number-error"} className="text-sm text-destructive">
              {messages.invalidNumber}
            </p>
          ) : (
            <p
              id={id + "-number-hint"}
              className="text-sm text-muted-foreground"
            >
              {messages.numberHint}
            </p>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-x-3 sm:gap-y-2">
          <div className="grid gap-2 sm:row-span-2 sm:grid-rows-subgrid">
            <Label
              htmlFor={id + "-target"}
              className="self-end [overflow-wrap:anywhere] hyphens-auto"
            >
              {messages.target}
            </Label>
            <Input
              id={id + "-target"}
              className="h-11 min-w-0 font-mono"
              dir="ltr"
              inputMode="numeric"
              value={target}
              aria-invalid={targetError || undefined}
              aria-describedby={targetError ? id + "-target-error" : undefined}
              onBlur={() => setTargetTouched(true)}
              onChange={(event) => setTarget(event.currentTarget.value)}
            />
          </div>
          {targetError && (
            <p
              id={id + "-target-error"}
              className="text-sm text-destructive sm:col-span-2 sm:row-start-3"
            >
              {messages.invalidTarget}
            </p>
          )}
          <div className="grid gap-2 sm:row-span-2 sm:grid-rows-subgrid">
            <Label htmlFor={id + "-rounding"} className="self-end">
              {messages.rounding}
            </Label>
            <select
              id={id + "-rounding"}
              className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50 sm:px-3 sm:text-sm"
              value={rule}
              onChange={(event) =>
                setRule(event.currentTarget.value as RoundingRule)
              }
            >
              <option value="halfUp">{messages.halfUp}</option>
              <option value="halfEven">{messages.halfEven}</option>
            </select>
          </div>
        </div>
      </div>

      <section
        aria-label={messages.count}
        className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6"
      >
        <div aria-live="polite" className="min-w-0">
          {number.kind === "valid" ? (
            <dl className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <dt className="font-medium">{messages.count}</dt>
              <dd className="font-heading text-3xl font-semibold tabular-nums">
                {number.value.count.toLocaleString(lang)}
              </dd>
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{messages.empty}</p>
          )}
        </div>
        {rounded && (
          <div className="grid min-w-0 gap-3 border-t pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-medium">{messages.rounded}</h2>
              <ToolCopyButton
                value={rounded.value}
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                failedLabel={messages.copyFailed}
                className="min-h-10 max-w-full whitespace-normal"
              />
            </div>
            <div aria-live="polite" className="grid min-w-0 gap-3">
              <p className="font-mono text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums sm:text-3xl">
                <bdi dir="ltr">{display(rounded.value)}</bdi>
              </p>
              {rounded.scientific && (
                <dl className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <dt className="text-muted-foreground">
                    {messages.scientific}
                  </dt>
                  <dd className="min-w-0 font-mono [overflow-wrap:anywhere] tabular-nums">
                    <bdi dir="ltr">{display(rounded.scientific)}</bdi>
                  </dd>
                </dl>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
