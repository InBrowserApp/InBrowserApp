import { useId } from "react"
import type { Ref } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Trash2 } from "@workspace/ui/icons"

import { categoryUnits } from "./core/price"
import type { Category, Unit } from "./core/price"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
export type NumericField = "price" | "size" | "packs"
export type OfferDraft = Record<NumericField, string> & {
  id: number
  unit: Unit
}

export const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"

function OfferCard({
  draft,
  category,
  messages,
  name,
  onChange,
  onRemove,
  removeLabel,
  amountRef,
  errors,
  labels,
  price,
  perUnit,
  winner,
}: {
  draft: OfferDraft
  category: Category
  messages: Messages
  name: string
  onChange: (change: Partial<Omit<OfferDraft, "id">>) => void
  onRemove?: () => void
  removeLabel: string
  amountRef?: Ref<HTMLInputElement>
  errors: Partial<Record<NumericField, string>>
  labels: Record<Unit, string>
  price?: string
  perUnit: string
  winner?: string
}) {
  const id = useId()
  const fields = [
    { key: "price", label: messages.totalPrice },
    { key: "packs", label: messages.packs },
    {
      key: "size",
      label:
        category === "count" ? messages.itemsPerPack : messages.sizePerPack,
    },
  ] as const

  return (
    <section
      className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      aria-labelledby={id + "-title"}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id={id + "-title"} className="font-heading text-lg font-semibold">
          {name}
        </h2>
        {onRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={removeLabel}
            onClick={onRemove}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2">
        {fields.map(({ key, label }) => {
          const fieldId = id + "-" + key
          const error = errors[key]
          const showUnit = key === "size" && category !== "count"
          return (
            <div
              key={key}
              className="row-span-2 grid min-w-0 grid-rows-subgrid last:col-span-2"
            >
              <Label className="leading-snug" htmlFor={fieldId}>
                {label}
              </Label>
              <div className="grid content-start gap-2">
                <div
                  className={
                    showUnit
                      ? category === "volume"
                        ? "grid gap-2 min-[420px]:grid-cols-[minmax(6rem,1fr)_minmax(0,auto)]"
                        : "grid grid-cols-[minmax(0,1fr)_auto] gap-2"
                      : undefined
                  }
                >
                  <Input
                    ref={key === "price" ? amountRef : undefined}
                    id={fieldId}
                    className="h-11"
                    inputMode={
                      key === "packs" ||
                      (key === "size" && category === "count")
                        ? "numeric"
                        : "decimal"
                    }
                    dir="ltr"
                    value={draft[key]}
                    onChange={(event) =>
                      onChange({ [key]: event.currentTarget.value })
                    }
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? fieldId + "-error" : undefined}
                  />
                  {showUnit && (
                    <select
                      className={selectClass}
                      aria-label={messages.quantityUnit}
                      value={draft.unit}
                      onChange={(event) =>
                        onChange({ unit: event.currentTarget.value as Unit })
                      }
                    >
                      {categoryUnits[category].input.map((unit) => (
                        <option value={unit} key={unit}>
                          {labels[unit]}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                {error && (
                  <p
                    className="text-sm text-destructive"
                    id={fieldId + "-error"}
                  >
                    {error}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div
        role="status"
        aria-label={messages.unitPrice}
        className="grid min-w-0 gap-1 rounded-lg border bg-muted/35 p-3 data-[winner=true]:border-foreground/40"
        data-winner={Boolean(winner)}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="text-sm text-muted-foreground">
            {messages.unitPrice}
          </span>
          {winner && <span className="text-xs font-semibold">{winner}</span>}
        </div>
        {price !== undefined ? (
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <bdi className="min-w-0 font-heading text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums">
              {price}
            </bdi>
            <span className="text-sm text-muted-foreground">{perUnit}</span>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {messages.emptyResult}
          </p>
        )}
      </div>
    </section>
  )
}

export { OfferCard }
