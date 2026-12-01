import { useId } from "react"
import type { Ref } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Trash2 } from "@workspace/ui/icons"

import type { ItemDraft } from "./core/amounts"
import type { Messages } from "./document-preview"

export function ItemEditor({
  item,
  number,
  messages,
  invalidQuantity,
  invalidPrice,
  onChange,
  onRemove,
  descriptionRef,
}: {
  item: ItemDraft
  number: string
  messages: Messages
  invalidQuantity: boolean
  invalidPrice: boolean
  onChange: (value: Partial<Omit<ItemDraft, "id">>) => void
  onRemove?: () => void
  descriptionRef?: Ref<HTMLInputElement>
}) {
  const id = useId()
  const fields = [
    {
      key: "quantity",
      error: invalidQuantity ? messages.quantityError : undefined,
    },
    { key: "unitPrice", error: invalidPrice ? messages.priceError : undefined },
  ] as const

  return (
    <div
      className="grid gap-3 rounded-lg border p-3"
      role="group"
      aria-labelledby={id + "-title"}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <p id={id + "-title"} className="text-sm font-semibold">
          {messages.item.replace("{number}", number)}
        </p>
        {onRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRemove}
            aria-label={messages.removeItem.replace("{number}", number)}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        )}
      </div>
      <div className="grid gap-2">
        <Label htmlFor={id + "-description"}>{messages.description}</Label>
        <Input
          ref={descriptionRef}
          id={id + "-description"}
          dir="auto"
          value={item.description}
          onChange={(event) =>
            onChange({ description: event.currentTarget.value })
          }
        />
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2">
        {fields.map(({ key, error }) => {
          const fieldId = id + "-" + key
          return (
            <div
              key={key}
              className="row-span-2 grid min-w-0 grid-rows-subgrid"
            >
              <Label className="leading-snug" htmlFor={fieldId}>
                {messages[key]}
              </Label>
              <div className="grid content-start gap-2">
                <Input
                  id={fieldId}
                  dir="ltr"
                  inputMode="decimal"
                  value={item[key]}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? fieldId + "-error" : undefined}
                  onChange={(event) =>
                    onChange({ [key]: event.currentTarget.value })
                  }
                />
                {error && (
                  <p
                    id={fieldId + "-error"}
                    className="text-sm text-destructive"
                  >
                    {error}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
