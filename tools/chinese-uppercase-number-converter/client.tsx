import { useEffect, useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { RefreshCcw } from "@workspace/ui/icons"

import {
  convertNumberToUppercase,
  convertUppercaseToNumber,
  type UppercaseVariant,
} from "./core/conversion"
import { readNumerals } from "./core/numerals"
import type englishMessages from "./messages/en.json"

export type ChineseUppercaseNumberConverterMessages = typeof englishMessages

type ChineseUppercaseNumberConverterClientProps = Readonly<{
  lang: string
  messages: ChineseUppercaseNumberConverterMessages
}>

type ConversionInput = {
  field: "number" | "uppercase" | "ordinary" | "digits"
  value: string
}

function readNumber({ field, value }: ConversionInput) {
  if (field === "number") return { value }
  if (field === "uppercase") return convertUppercaseToNumber(value)
  const number = readNumerals(value, field)
  return { value: number ?? "", error: number === null ? field : null }
}

const STORAGE_KEYS = {
  variant: "tools:chinese-uppercase-number-converter:variant",
  number: "tools:chinese-uppercase-number-converter:number",
} as const

const DEFAULT_INPUT = { field: "number", value: "1234.56" } as const

function ChineseUppercaseNumberConverterClient({
  lang,
  messages,
}: ChineseUppercaseNumberConverterClientProps) {
  const id = useId()
  const defaultVariant = lang === "zh-TW" ? "traditional" : "simplified"

  const [variant, setVariant] = useState<UppercaseVariant>(defaultVariant)
  const [input, setInput] = useState<ConversionInput>(DEFAULT_INPUT)
  const { value: numberValue, error: inputError } = readNumber(input)
  const result = convertNumberToUppercase(numberValue, variant)
  const errorMessages = {
    invalidFormat:
      input.field === "uppercase"
        ? messages.uppercaseInvalidFormat
        : messages.numberInvalidFormat,
    outOfRange:
      input.field === "uppercase"
        ? messages.uppercaseOutOfRange
        : messages.numberOutOfRange,
    tooManyDecimals: messages.numberTooManyDecimals,
    invalidCharacters: messages.uppercaseInvalidCharacters,
    ordinary: messages.ordinaryInvalid,
    digits: messages.digitsInvalid,
  }
  const error = inputError || result.error
  const fields = [
    [
      "number",
      messages.numberLabel,
      messages.numberPlaceholder,
      messages.copyNumberLabel,
      numberValue,
    ],
    [
      "uppercase",
      messages.uppercaseLabel,
      messages.uppercasePlaceholder,
      messages.copyUppercaseLabel,
      result.value,
    ],
    [
      "ordinary",
      messages.ordinaryLabel,
      "一千二百三十四",
      messages.copyOrdinaryLabel,
      result.ordinary,
    ],
    [
      "digits",
      messages.digitsLabel,
      "一二三四",
      messages.copyDigitsLabel,
      result.digits,
    ],
  ] as const

  useEffect(() => {
    const storedVariant = window.localStorage.getItem(STORAGE_KEYS.variant)
    const storedNumber = window.localStorage.getItem(STORAGE_KEYS.number)

    setVariant(
      isUppercaseVariant(storedVariant) ? storedVariant : defaultVariant
    )
    setInput({ field: "number", value: storedNumber ?? DEFAULT_INPUT.value })
  }, [defaultVariant])

  function handleInputChange(field: ConversionInput["field"], value: string) {
    const next = { field, value }
    setInput(next)
    window.localStorage.setItem(STORAGE_KEYS.number, readNumber(next).value)
  }

  function handleVariantChange(nextVariant: string) {
    if (!isUppercaseVariant(nextVariant)) return

    setVariant(nextVariant)
    window.localStorage.setItem(STORAGE_KEYS.variant, nextVariant)

    if (input.field !== "number" && result.isValid) {
      setInput({ field: "number", value: numberValue })
    }
  }

  function handleReset() {
    window.localStorage.removeItem(STORAGE_KEYS.variant)
    window.localStorage.removeItem(STORAGE_KEYS.number)
    setVariant(defaultVariant)
    setInput(DEFAULT_INPUT)
  }

  return (
    <ToolPanelCard size="sm">
      <ToolPanelCardContent className="grid gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ToggleGroup
            type="single"
            aria-label={messages.styleTitle}
            value={variant}
            onValueChange={handleVariantChange}
            variant="outline"
            size="sm"
            className="max-w-full flex-wrap"
          >
            <ToggleGroupItem value="simplified">
              {messages.simplifiedLabel}
            </ToggleGroupItem>
            <ToggleGroupItem value="traditional">
              {messages.traditionalLabel}
            </ToggleGroupItem>
          </ToggleGroup>
          <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
            <RefreshCcw data-icon="inline-start" />
            {messages.resetLabel}
          </Button>
        </div>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {fields.map(([field, label, placeholder, copyLabel, output]) => {
            const fieldId = id + field
            const errorId = fieldId + "-error"
            const active = input.field === field
            const feedback = active && error ? errorMessages[error] : null
            const value = active ? input.value : output
            return (
              <Field
                key={field}
                data-invalid={feedback ? true : undefined}
                className="min-w-0 gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel htmlFor={fieldId}>{label}</FieldLabel>
                  <ToolCopyButton
                    value={
                      field === "number" && active ? result.normalized : value
                    }
                    copyLabel={copyLabel}
                    copiedLabel={messages.copiedLabel}
                    disabled={!result.isValid}
                    size="icon-sm"
                    variant="ghost"
                  />
                </div>
                <Textarea
                  id={fieldId}
                  dir="ltr"
                  value={value}
                  inputMode={field === "number" ? "decimal" : "text"}
                  aria-invalid={feedback ? true : undefined}
                  aria-describedby={feedback ? errorId : undefined}
                  placeholder={placeholder}
                  spellCheck={false}
                  className="min-h-16 resize-y text-lg leading-relaxed md:text-lg"
                  onChange={(event) =>
                    handleInputChange(field, event.target.value)
                  }
                />
                <FieldError id={errorId}>{feedback}</FieldError>
              </Field>
            )
          })}
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

function isUppercaseVariant(value: string | null): value is UppercaseVariant {
  return value === "simplified" || value === "traditional"
}

export default ChineseUppercaseNumberConverterClient
