import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import {
  calculate,
  formatDecimal,
  formatFraction,
  formatMixed,
  parseFraction,
  symbols,
} from "./core/fractions"

import type { Operation } from "./core/fractions"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const example = { first: "1 1/2", second: "3/4" }
const operations = [
  "add",
  "subtract",
  "multiply",
  "divide",
  "simplify",
] as const

export default function FractionCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [inputs, setInputs] = useState(example)
  const [operation, setOperation] = useState<Operation>("add")
  const [touched, setTouched] = useState({ first: false, second: false })
  const first = parseFraction(inputs.first, lang)
  const second = parseFraction(inputs.second, lang)
  const unary = operation === "simplify"
  const divideByZero =
    operation === "divide" &&
    second.kind === "valid" &&
    second.value.numerator === 0n

  function getCalculation() {
    if (first.kind !== "valid") return null
    const left = formatFraction(first.value)
    if (operation === "simplify") {
      const calculation = calculate(first.value, operation)
      if (first.text !== left) {
        calculation.steps.unshift({
          label: "rewrite",
          equation: `${first.text} = ${left}`,
        })
      }
      return calculation
    }

    if (second.kind !== "valid" || divideByZero) return null
    const calculation = calculate(first.value, operation, second.value)
    const right = formatFraction(second.value)
    if (first.text !== left || second.text !== right) {
      const symbol = symbols[operation]
      calculation.steps.unshift({
        label: "rewrite",
        equation: `(${first.text}) ${symbol} (${second.text}) = (${left}) ${symbol} (${right})`,
      })
    }
    return calculation
  }

  const calculation = getCalculation()
  const steps = calculation?.steps ?? []
  const exact = calculation ? formatFraction(calculation.result) : ""
  const mixed = calculation ? formatMixed(calculation.result) : null
  const fields = [
    { key: "first", parsed: first, placeholder: example.first },
    { key: "second", parsed: second, placeholder: example.second },
  ] as const

  function loadExample() {
    setInputs(example)
    setOperation("add")
    setTouched({ first: false, second: false })
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid gap-2">
          <Label htmlFor={id + "-operation"}>{messages.operation}</Label>
          <select
            id={id + "-operation"}
            className="h-11 min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50 sm:text-sm"
            value={operation}
            onChange={(event) =>
              setOperation(event.currentTarget.value as Operation)
            }
          >
            {operations.map((item) => (
              <option key={item} value={item}>
                {messages[item]}
              </option>
            ))}
          </select>
        </div>
        <div
          className={cn(
            "grid items-start gap-4",
            !unary && "min-[360px]:grid-cols-2"
          )}
        >
          {fields.map(({ key, parsed, placeholder }) => {
            if (key === "second" && unary) return null
            const fieldId = id + "-" + key
            const error =
              key === "second" && divideByZero
                ? messages.divideByZero
                : touched[key] &&
                    (parsed.kind === "invalid" ||
                      parsed.kind === "zeroDenominator")
                  ? messages[parsed.kind]
                  : null
            return (
              <div className="grid min-w-0 gap-2" key={key}>
                <Label htmlFor={fieldId}>{messages[key]}</Label>
                <Input
                  id={fieldId}
                  className="h-11 font-mono"
                  dir="ltr"
                  autoComplete="off"
                  spellCheck={false}
                  value={inputs[key]}
                  placeholder={placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={
                    error ? fieldId + "-error" : id + "-formats"
                  }
                  onBlur={() =>
                    setTouched((previous) => ({ ...previous, [key]: true }))
                  }
                  onChange={(event) => {
                    const value = event.currentTarget.value
                    setTouched((previous) => ({ ...previous, [key]: false }))
                    setInputs((previous) => ({ ...previous, [key]: value }))
                  }}
                />
                {error && (
                  <p
                    className="text-sm text-destructive"
                    id={fieldId + "-error"}
                  >
                    {error}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p id={id + "-formats"} className="text-sm text-muted-foreground">
          {messages.formats}
        </p>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 max-w-full justify-self-start whitespace-normal"
          onClick={loadExample}
        >
          <RotateCcw aria-hidden="true" data-icon="inline-start" />
          {messages.example}
        </Button>
      </div>

      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div
            aria-live="polite"
            aria-atomic="true"
            className="grid min-w-0 gap-1"
          >
            <h2 className="text-sm font-medium text-muted-foreground">
              {messages.exact}
            </h2>
            {calculation ? (
              <p className="font-heading text-4xl font-semibold [overflow-wrap:anywhere] tabular-nums">
                <bdi dir="ltr">{exact}</bdi>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">{messages.empty}</p>
            )}
          </div>
          {calculation && (
            <ToolCopyButton
              value={exact}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        {calculation && (
          <dl className="grid gap-2 border-t pt-4 text-sm">
            {mixed !== null && (
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <dt className="text-muted-foreground">{messages.mixed}</dt>
                <dd className="min-w-0 font-medium [overflow-wrap:anywhere] tabular-nums">
                  <bdi dir="ltr">{mixed}</bdi>
                </dd>
              </div>
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <dt className="text-muted-foreground">{messages.decimal}</dt>
              <dd className="min-w-0 font-medium [overflow-wrap:anywhere] tabular-nums">
                <bdi dir="ltr">{formatDecimal(calculation.result, lang)}</bdi>
              </dd>
            </div>
          </dl>
        )}
        {steps.length > 0 && (
          <section className="grid gap-3 border-t pt-4">
            <h2 className="font-medium">{messages.steps}</h2>
            <ol className="ms-5 grid list-decimal gap-2.5 text-sm">
              {steps.map(({ label, equation }) => (
                <li key={label}>
                  <p className="text-muted-foreground">{messages[label]}</p>
                  <p className="mt-0.5 font-mono [overflow-wrap:anywhere]">
                    <bdi dir="ltr">{equation}</bdi>
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  )
}
