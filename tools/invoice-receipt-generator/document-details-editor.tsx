import { useId } from "react"

import { MAX_ISO_DATE, MIN_ISO_DATE } from "@workspace/calendar-date"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"

import type { Messages } from "./document-preview"

const currencies =
  "AED AUD BRL CAD CHF CNY EUR GBP ILS IDR INR JPY KRW MXN MYR NOK NZD PLN RUB SAR SEK SGD THB TRY TWD USD VND".split(
    " "
  )

export const initialDetails = {
  number: "",
  issueDate: "",
  paymentDate: "",
  dueDate: "",
  paymentMethod: "",
  currency: "USD",
  seller: "",
  shipTo: "",
  customer: "",
}

type Details = typeof initialDetails
export type DateField = "issueDate" | "paymentDate" | "dueDate"

export function DocumentDetailsEditor({
  draft,
  invoice,
  validCurrency,
  dateErrors,
  shipTo,
  messages,
  onChange,
  onDateInput,
}: {
  draft: Details
  invoice: boolean
  validCurrency: boolean
  shipTo?: string
  dateErrors: Partial<Record<DateField, string>>
  messages: Messages
  onChange: (key: keyof Details, value: string) => void
  onDateInput: (key: DateField, badInput: boolean) => void
}) {
  const id = useId()
  const dateKey = invoice ? "issueDate" : "paymentDate"
  const extraKey = invoice ? "dueDate" : "paymentMethod"

  return (
    <div className="grid gap-3">
      <h2 className="font-heading text-lg font-semibold">
        {messages.documentDetails}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["number", "currency", dateKey, extraKey] as const).map((key) => {
          const fieldId = id + "-" + key
          const isDate =
            key === "issueDate" || key === "paymentDate" || key === "dueDate"
          const error = isDate
            ? dateErrors[key]
            : key === "currency" && !validCurrency
              ? messages.currencyError
              : undefined
          return (
            <div key={key} className="grid min-w-0 content-start gap-2">
              <Label htmlFor={fieldId}>{messages[key]}</Label>
              <Input
                id={fieldId}
                type={isDate ? "date" : "text"}
                className={isDate ? "h-11 max-w-full dark:scheme-dark" : "h-11"}
                dir={key === "currency" ? "ltr" : "auto"}
                min={isDate ? MIN_ISO_DATE : undefined}
                max={isDate ? MAX_ISO_DATE : undefined}
                list={key === "currency" ? id + "-currencies" : undefined}
                autoCapitalize={key === "currency" ? "characters" : undefined}
                required={
                  key === "number" || key === "currency" || key === dateKey
                }
                value={draft[key]}
                onChange={(event) => onChange(key, event.currentTarget.value)}
                onInput={
                  isDate
                    ? (event) =>
                        onDateInput(key, event.currentTarget.validity.badInput)
                    : undefined
                }
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? fieldId + "-error" : undefined}
              />
              {error && (
                <p id={fieldId + "-error"} className="text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>
          )
        })}
        <datalist id={id + "-currencies"}>
          {currencies.map((code) => (
            <option value={code} key={code} />
          ))}
        </datalist>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["seller", "customer"] as const).map((key) => (
          <div key={key} className="grid min-w-0 gap-2">
            <Label htmlFor={id + "-" + key}>
              {key === "customer" && !invoice
                ? messages.optionalCustomer
                : messages[key]}
            </Label>
            <Textarea
              id={id + "-" + key}
              rows={3}
              dir="auto"
              required={key === "seller" || invoice}
              value={draft[key]}
              onChange={(event) => onChange(key, event.currentTarget.value)}
            />
          </div>
        ))}
      </div>
      {shipTo && (
        <div className="grid gap-2">
          <Label htmlFor={id + "-ship"}>{shipTo}</Label>
          <Textarea
            dir="auto"
            rows={2}
            id={id + "-ship"}
            value={draft.shipTo}
            onChange={(e) => onChange("shipTo", e.target.value)}
          />
        </div>
      )}
    </div>
  )
}
