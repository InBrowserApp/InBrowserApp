import { useEffect, useId, useRef, type Ref } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { fitBox } from "./fields"
import type { DraftField, Messages, Selection, Widget } from "./types"

const dimensions = ["left", "top", "width", "height"] as const

function roundPosition(value: number) {
  return Math.round(value * 10) / 10
}

export function FieldProperties({
  fieldListRef,
  fields,
  field,
  widget,
  disabled,
  problem,
  format,
  select,
  editField,
  editWidget,
  addRadio,
  removeRadio,
  remove,
  messages: m,
}: {
  fieldListRef: Ref<HTMLSelectElement>
  fields: DraftField[]
  field: DraftField | undefined
  widget: Widget | undefined
  disabled: boolean
  problem: "invalidName" | "invalidChoices" | undefined
  format: (number: number) => string
  select: (selection: Selection, page: number) => void
  editField: (changes: Partial<DraftField>) => void
  editWidget: (changes: Partial<Widget>) => void
  addRadio: () => void
  removeRadio: () => void
  remove: () => void
  messages: Messages
}) {
  const choiceInput = useId()
  return (
    <Card className="min-w-0 gap-3 py-4">
      <CardHeader>
        <CardTitle>{m.fields}</CardTitle>
      </CardHeader>
      <CardContent>
        <fieldset disabled={disabled} className="grid min-w-0 gap-3">
          <select
            ref={fieldListRef}
            aria-label={m.fields}
            value={widget?.id ?? ""}
            onChange={(event) => {
              const id = Number(event.currentTarget.value)
              for (const candidate of fields) {
                const target = candidate.widgets.find((item) => item.id === id)
                if (target) {
                  select({ field: candidate.id, widget: id }, target.page)
                  break
                }
              }
            }}
            className="h-11 min-w-0 rounded-md border bg-background px-3 text-sm"
          >
            {!widget && (
              <option value="" disabled>
                {m.fields}
              </option>
            )}
            {fields.flatMap((candidate) =>
              candidate.widgets.map((item) => (
                <option key={item.id} value={item.id}>
                  {candidate.label || candidate.name || m[candidate.kind]}
                  {candidate.kind === "radio" ? ` · ${item.value}` : ""} ·{" "}
                  {m.pageLabel.replace("{page}", format(item.page))}
                </option>
              ))
            )}
          </select>
          {field && widget && (
            <>
              <label className="grid gap-1.5 text-sm font-medium">
                {m.fieldName}
                <Input
                  dir="auto"
                  value={field.name}
                  onChange={(event) =>
                    editField({ name: event.currentTarget.value })
                  }
                  aria-invalid={problem === "invalidName"}
                  className="min-h-10 font-normal"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                {m.fieldLabel}
                <Input
                  dir="auto"
                  value={field.label}
                  onChange={(event) =>
                    editField({ label: event.currentTarget.value })
                  }
                  className="min-h-10 font-normal"
                />
              </label>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <label className="flex min-h-10 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(event) =>
                      editField({ required: event.currentTarget.checked })
                    }
                    className="size-4 accent-primary"
                  />
                  {m.required}
                </label>
                {field.kind === "text" && (
                  <label className="flex min-h-10 items-center gap-2">
                    <input
                      type="checkbox"
                      checked={field.multiline}
                      onChange={(event) =>
                        editField({ multiline: event.currentTarget.checked })
                      }
                      className="size-4 accent-primary"
                    />
                    {m.multiline}
                  </label>
                )}
              </div>
              {field.kind === "dropdown" && (
                <div className="grid gap-1.5 text-sm">
                  <label htmlFor={choiceInput} className="font-medium">
                    {m.choices}
                  </label>
                  <textarea
                    id={choiceInput}
                    rows={3}
                    dir="auto"
                    value={field.choices}
                    onChange={(event) =>
                      editField({ choices: event.currentTarget.value })
                    }
                    aria-invalid={problem === "invalidChoices"}
                    aria-describedby={`${choiceInput}-hint`}
                    className="min-w-0 rounded-md border bg-background p-2 text-base font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <p
                    id={`${choiceInput}-hint`}
                    className="text-muted-foreground"
                  >
                    {m.choicesHint}
                  </p>
                </div>
              )}
              {field.kind === "radio" && (
                <>
                  <label className="grid gap-1.5 text-sm font-medium">
                    {m.radioValue}
                    <Input
                      dir="auto"
                      value={widget.value}
                      onChange={(event) =>
                        editWidget({ value: event.currentTarget.value })
                      }
                      aria-invalid={problem === "invalidChoices"}
                      className="min-h-10 font-normal"
                    />
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="min-h-10 whitespace-normal"
                      onClick={addRadio}
                    >
                      <Plus aria-hidden="true" />
                      {m.addRadioOption}
                    </Button>
                    {field.widgets.length > 2 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="min-h-10 whitespace-normal"
                        onClick={removeRadio}
                      >
                        {m.removeRadioOption}
                      </Button>
                    )}
                  </div>
                </>
              )}
              {problem && (
                <p role="alert" className="text-sm text-destructive">
                  {m[problem]}
                </p>
              )}
              <fieldset className="grid min-w-0 grid-cols-2 gap-2 rounded-md border p-2 text-sm">
                <legend className="px-1 font-medium">{m.positionSize}</legend>
                <p className="col-span-2 text-muted-foreground">{m.moveHint}</p>
                {dimensions.map((key) => {
                  const value = roundPosition(widget.box[key])
                  return (
                    <PositionInput
                      key={`${widget.id}-${key}`}
                      label={m[key]}
                      value={value}
                      min={key === "width" || key === "height" ? 1 : 0}
                      save={(next) => {
                        if (!Number.isFinite(next) || next === value)
                          return value
                        const box = fitBox({ ...widget.box, [key]: next })
                        editWidget({ box })
                        return roundPosition(box[key])
                      }}
                    />
                  )
                })}
              </fieldset>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="min-h-10 justify-self-start whitespace-normal text-destructive"
                onClick={remove}
              >
                <Trash2 aria-hidden="true" />
                {m.deleteField}
              </Button>
            </>
          )}
        </fieldset>
      </CardContent>
    </Card>
  )
}

function PositionInput({
  label,
  value,
  min,
  save,
}: {
  label: string
  value: number
  min: number
  save: (next: number) => number
}) {
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (input.current) input.current.value = String(value)
  }, [value])

  function commit(element: HTMLInputElement) {
    element.value = String(save(element.valueAsNumber))
  }

  return (
    <label className="grid gap-1">
      {label}
      <Input
        ref={input}
        dir="ltr"
        type="number"
        inputMode="decimal"
        step="0.1"
        min={min}
        max={100}
        defaultValue={value}
        className="min-h-10 tabular-nums"
        onBlur={(event) => commit(event.currentTarget)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault()
            commit(event.currentTarget)
          }
        }}
      />
    </label>
  )
}
