import { useId, useRef, useState } from "react"
import { parseNumber } from "@workspace/localized-number"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@workspace/ui/components/ui/input-group"
import { ChevronDown } from "@workspace/ui/icons"
import { calculatePrintCost } from "./core/cost"
import { CostBreakdown } from "./cost-breakdown"

import type Messages from "./messages/en.json"

const example = {
  filamentUsed: 120,
  spoolPrice: 25,
  spoolWeight: 1000,
  parts: 2,
  hours: 4,
  minutes: 0,
  averagePower: 100,
  electricityRate: 0.25,
  machineRate: 0.5,
}

type FieldName = keyof typeof example
type Fields = Record<FieldName, string>
type NumberFields = Record<FieldName, number | undefined>
type FieldErrors = Partial<Record<FieldName, string>>
type Estimate = ReturnType<typeof calculatePrintCost>

const fields = Object.keys(example) as FieldName[]
const units: Partial<Record<FieldName, string>> = {
  filamentUsed: "g",
  spoolWeight: "g",
  averagePower: "W",
}
const currencies = [
  "AED",
  "ARS",
  "AUD",
  "BRL",
  "CAD",
  "CHF",
  "CLP",
  "CNY",
  "COP",
  "DKK",
  "EGP",
  "EUR",
  "GBP",
  "HKD",
  "IDR",
  "ILS",
  "INR",
  "JPY",
  "KRW",
  "MXN",
  "MYR",
  "NOK",
  "NZD",
  "PEN",
  "PHP",
  "PLN",
  "RUB",
  "SAR",
  "SEK",
  "SGD",
  "THB",
  "TRY",
  "TWD",
  "UAH",
  "USD",
  "VND",
  "ZAR",
]

function formattedFields(
  lang: string,
  values: Partial<Record<FieldName, number>>
): Fields {
  const format = new Intl.NumberFormat(lang, { useGrouping: false })
  return Object.fromEntries(
    fields.map((name) => {
      const value = values[name]
      return [name, value === undefined ? "" : format.format(value)]
    })
  ) as Fields
}

function evaluate(input: Fields, lang: string, messages: typeof Messages) {
  const numbers = Object.fromEntries(
    fields.map((name) => {
      const parsed = parseNumber(input[name], lang)
      return [
        name,
        parsed.kind === "valid"
          ? parsed.value
          : parsed.kind === "empty"
            ? undefined
            : NaN,
      ]
    })
  ) as NumberFields
  const {
    filamentUsed,
    spoolPrice,
    spoolWeight,
    parts,
    hours,
    minutes,
    averagePower,
    electricityRate,
    machineRate,
  } = numbers
  const errors: FieldErrors = {}
  for (const name of fields) {
    const value = numbers[name]
    if (value !== undefined && !(value >= 0))
      errors[name] = messages.amountError
  }
  if (spoolWeight === undefined || !(spoolWeight > 0))
    errors.spoolWeight = messages.spoolError
  if (parts === undefined || !Number.isSafeInteger(parts) || parts < 1)
    errors.parts = messages.partsError
  if (
    Object.keys(errors).length > 0 ||
    spoolWeight === undefined ||
    parts === undefined
  ) {
    return { errors, status: messages.checkInputs }
  }
  if (filamentUsed === undefined || spoolPrice === undefined)
    return { errors, status: messages.empty }

  if ((averagePower === undefined) !== (electricityRate === undefined)) {
    return { errors, status: messages.electricityIncomplete }
  }
  const electricity =
    averagePower !== undefined && electricityRate !== undefined
      ? { power: averagePower, rate: electricityRate }
      : undefined
  const printHours = (hours ?? 0) + (minutes ?? 0) / 60
  if ((electricity || machineRate !== undefined) && printHours === 0) {
    return { errors, status: messages.timeIncomplete }
  }
  const estimate: Estimate = calculatePrintCost({
    filamentUsed,
    spoolPrice,
    spoolWeight,
    parts,
    printHours,
    electricity,
    machineRate,
  })
  return {
    errors,
    estimate,
    parts,
    status: estimate === null ? messages.resultError : "",
  }
}

export default function Calculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof Messages
}) {
  const id = useId()
  const details = useRef<HTMLDetailsElement>(null)
  const [input, setInput] = useState(() =>
    formattedFields(lang, { spoolWeight: 1000, parts: 1 })
  )
  const [currency, setCurrency] = useState("")
  const { errors, estimate, parts, status } = evaluate(input, lang, m)

  function field(name: FieldName) {
    const fieldId = `${id}-${name}`
    const error = errors[name]
    const unit = units[name]
    const description = [unit && `${fieldId}-unit`, error && `${fieldId}-error`]
      .filter(Boolean)
      .join(" ")
    return (
      <Field className="min-w-0 gap-2" data-invalid={Boolean(error)}>
        <FieldLabel className="wrap-anywhere" htmlFor={fieldId}>
          {m[name]}
        </FieldLabel>
        <InputGroup className="h-11">
          <InputGroupInput
            id={fieldId}
            dir="ltr"
            inputMode={name === "parts" ? "numeric" : "decimal"}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={description || undefined}
            value={input[name]}
            onChange={(event) => {
              const value = event.currentTarget.value
              setInput((previous) => ({ ...previous, [name]: value }))
            }}
          />
          {unit && (
            <InputGroupAddon align="inline-end" className="rtl:pr-0 rtl:pl-2">
              <InputGroupText id={`${fieldId}-unit`}>
                <bdi>{unit}</bdi>
              </InputGroupText>
            </InputGroupAddon>
          )}
        </InputGroup>
        {error && <FieldError id={`${fieldId}-error`}>{error}</FieldError>}
      </Field>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="grid min-w-0 gap-4">
        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{m.job}</CardTitle>
            <Button
              type="button"
              variant="outline"
              className="min-h-11 sm:min-h-0"
              onClick={() => {
                setInput(formattedFields(lang, example))
                if (details.current) details.current.open = true
              }}
            >
              {m.example}
            </Button>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 items-end gap-4">
              {field("filamentUsed")}
              {field("spoolPrice")}
              {field("spoolWeight")}
              {field("parts")}
            </div>
            <Field className="gap-2">
              <FieldLabel htmlFor={`${id}-currency`}>{m.currency}</FieldLabel>
              <select
                id={`${id}-currency`}
                value={currency}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:max-w-xs"
                onChange={(event) => setCurrency(event.currentTarget.value)}
              >
                <option value="">{m.noCurrency}</option>
                {currencies.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </select>
            </Field>
          </CardContent>
        </Card>
        <details ref={details} className="group rounded-xl border bg-card">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            {m.runningCosts}
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground group-open:rotate-180"
            />
          </summary>
          <div className="grid gap-4 border-t p-4">
            <p className="text-sm text-muted-foreground">{m.runningHint}</p>
            <fieldset className="grid min-w-0 grid-cols-2 gap-3">
              <legend className="mb-2 text-sm font-medium">
                {m.printTime}
              </legend>
              {field("hours")}
              {field("minutes")}
            </fieldset>
            <div className="grid items-start gap-4 sm:grid-cols-2">
              {field("averagePower")}
              {field("electricityRate")}
              {field("machineRate")}
            </div>
          </div>
        </details>
      </div>
      <CostBreakdown
        estimate={estimate}
        parts={parts}
        status={status}
        currency={currency}
        lang={lang}
        messages={m}
      />
    </div>
  )
}
