import { useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, RotateCw, Trash2 } from "@workspace/ui/icons"
import { Dimensions, Field, Position, selectClass } from "./editor-fields"
import { presets } from "./model"
import type { Furniture, Preset } from "./model"
import type { Messages } from "./types"
import type { Unit } from "./units"

export function FurnitureFields({
  messages: m,
  items,
  selected,
  active,
  name,
  format,
  preset,
  setPreset,
  addItem,
  select,
  updateItem,
  removeItem,
  unit,
}: {
  messages: Messages
  items: Furniture[]
  selected: number | null
  active: Furniture | undefined
  name: (item: Furniture) => string
  format: (value: number) => string
  preset: Preset
  setPreset: (preset: Preset) => void
  addItem: () => void
  select: (id: number) => void
  updateItem: (id: number, patch: Partial<Furniture>) => void
  removeItem: (id: number) => void
  unit: Unit
}) {
  const addButton = useRef<HTMLButtonElement>(null)

  return (
    <section className="grid gap-3 rounded-xl border bg-card p-4">
      <h2 className="font-semibold">{m.furniture}</h2>
      <div className="flex flex-wrap gap-2">
        <select
          className={`${selectClass} flex-1 basis-24`}
          value={preset}
          aria-label={m.furniture}
          onChange={(event) => setPreset(event.currentTarget.value as Preset)}
        >
          {(Object.keys(presets) as Preset[]).map((type) => (
            <option key={type} value={type}>
              {m[type]}
            </option>
          ))}
        </select>
        <Button
          ref={addButton}
          type="button"
          variant="outline"
          onClick={addItem}
        >
          <Plus aria-hidden="true" />
          {m.addFurniture}
        </Button>
      </div>
      {items.length > 0 && (
        <Field label={m.selectedItem}>
          <select
            className={selectClass}
            value={selected ?? ""}
            onChange={(event) => select(Number(event.currentTarget.value))}
          >
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {name(item)} · {format(item.width)} × {format(item.depth)}
              </option>
            ))}
          </select>
        </Field>
      )}
      {active && (
        <div className="grid gap-3 border-t pt-3">
          <Field label={m.name}>
            <Input
              value={active.name ?? m[active.preset]}
              onChange={(event) =>
                updateItem(active.id, { name: event.currentTarget.value })
              }
            />
          </Field>
          <Dimensions
            size={active}
            unit={unit}
            onChange={(patch) => updateItem(active.id, patch)}
            messages={m}
          />
          <Position
            rectangle={active}
            unit={unit}
            onChange={(patch) => updateItem(active.id, patch)}
            messages={m}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() =>
                updateItem(active.id, {
                  width: active.depth,
                  depth: active.width,
                })
              }
            >
              <RotateCw aria-hidden="true" />
              {m.rotate}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                removeItem(active.id)
                if (items.length === 1) addButton.current?.focus()
              }}
            >
              <Trash2 aria-hidden="true" />
              {m.remove}
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
