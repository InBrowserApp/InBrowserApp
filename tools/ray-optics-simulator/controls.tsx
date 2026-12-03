import { useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Trash2 } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { isLens, type Part, type Scene } from "./core/scene"
import type Messages from "./messages/en.json"

const numberFields = {
  angle: { min: -180, max: 180, unit: "°" },
  focalLength: { min: 20, max: 600, unit: "" },
  size: { min: 20, max: 380, unit: "" },
}

type Field = keyof typeof numberFields
type Update = (id: number, changes: Partial<Part>) => void

function NumberField({
  field,
  item,
  messages,
  update,
}: {
  field: Field
  item: Part
  messages: typeof Messages
  update: Update
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const bounds = numberFields[field]
  const sign = field === "focalLength" && item.kind === "diverging" ? -1 : 1
  const min = sign === 1 ? bounds.min : -bounds.max
  const max = sign === 1 ? bounds.max : -bounds.min
  const value = sign * item[field]

  function commit(entered: number) {
    setDraft(null)
    if (!Number.isFinite(entered)) return
    const next = Math.round(Math.max(min, Math.min(max, entered)))
    if (next !== value) update(item.id, { [field]: sign * next })
  }

  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      <span>
        {messages[field]}
        {bounds.unit && (
          <span className="ms-1 text-muted-foreground">({bounds.unit})</span>
        )}
      </span>
      <Input
        dir="ltr"
        type="number"
        value={draft ?? value}
        min={min}
        max={max}
        step={1}
        onChange={(event) => setDraft(event.currentTarget.value)}
        onBlur={(event) => commit(event.currentTarget.valueAsNumber)}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit(event.currentTarget.valueAsNumber)
        }}
      />
    </label>
  )
}

export function Inspector({
  expanded,
  scene,
  item,
  messages,
  select,
  update,
  remove,
}: {
  expanded: boolean
  scene: Scene
  item: Part | undefined
  messages: typeof Messages
  select: (id: number | null) => void
  update: Update
  remove: (id: number) => void
}) {
  const fields: Field[] = ["angle"]
  if (item && isLens(item.kind)) fields.push("focalLength")
  if (item && item.size > 0) fields.push("size")

  return (
    <section
      aria-label={messages.selection}
      className={cn(
        "min-w-0 border-t bg-muted/20 p-4",
        expanded
          ? "sm:min-h-0 sm:overflow-y-auto sm:overscroll-contain sm:border-s sm:border-t-0"
          : "lg:border-s lg:border-t-0"
      )}
    >
      <label className="grid gap-2.5">
        <span className="text-sm font-semibold">{messages.selection}</span>
        <select
          className="h-9 w-full min-w-0 truncate rounded-lg border border-input bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={item?.id ?? ""}
          disabled={!scene.length}
          onChange={(event) =>
            select(event.target.value ? Number(event.target.value) : null)
          }
        >
          <option value="">—</option>
          {scene.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {messages[entry.kind]}
              {scene.some(
                (other) => other.id !== entry.id && other.kind === entry.kind
              )
                ? ` · ${entry.id}`
                : ""}
            </option>
          ))}
        </select>
      </label>
      {item ? (
        <div
          key={item.id}
          className={cn(
            "mt-4 grid grid-cols-2 items-end gap-3",
            expanded ? "sm:grid-cols-1" : "lg:grid-cols-1"
          )}
        >
          {fields.map((field) => (
            <NumberField
              key={field}
              field={field}
              item={item}
              messages={messages}
              update={update}
            />
          ))}
          <div>
            <Button
              type="button"
              variant="ghost"
              className="-ms-1.5"
              onClick={() => remove(item.id)}
            >
              <Trash2 aria-hidden="true" data-icon="inline-start" />
              {messages.remove}
            </Button>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">
          {messages.selectHint}
        </p>
      )}
    </section>
  )
}
