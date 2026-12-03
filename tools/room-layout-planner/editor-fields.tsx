import { useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { displayNumber, toCentimeters } from "./units"
import { fitDoor, walls } from "./model"
import type { ReactNode } from "react"
import type { Door, Rectangle, Size } from "./model"
import type { Messages } from "./types"
import type { Unit } from "./units"

export const selectClass =
  "h-10 w-full sm:h-9 min-w-0 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring"

export function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
    </label>
  )
}

function Measurement({
  label,
  value,
  unit,
  min,
  onChange,
}: {
  label: string
  value: number
  unit: Unit
  min: number
  onChange: (value: number) => void
}) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <Field label={label}>
      <Input
        className="h-10 sm:h-9"
        dir="ltr"
        type="number"
        inputMode="decimal"
        step="any"
        min={Number.isFinite(min) ? displayNumber(min, unit) : undefined}
        value={draft ?? displayNumber(value, unit)}
        onChange={(event) => setDraft(event.currentTarget.value)}
        onBlur={(event) => {
          const next = event.currentTarget.valueAsNumber
          if (draft !== null && Number.isFinite(next)) {
            onChange(Math.max(min, toCentimeters(next, unit)))
          }
          setDraft(null)
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur()
        }}
      />
    </Field>
  )
}

export function Dimensions({
  size,
  unit,
  onChange,
  messages: m,
}: {
  size: Size
  unit: Unit
  onChange: (patch: Partial<Size>) => void
  messages: Messages
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Measurement
        label={m.width}
        value={size.width}
        unit={unit}
        min={1}
        onChange={(width) => onChange({ width })}
      />
      <Measurement
        label={m.depth}
        value={size.depth}
        unit={unit}
        min={1}
        onChange={(depth) => onChange({ depth })}
      />
    </div>
  )
}

export function Position({
  rectangle,
  unit,
  onChange,
  messages: m,
}: {
  rectangle: Rectangle
  unit: Unit
  onChange: (patch: Partial<Rectangle>) => void
  messages: Messages
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Measurement
        label={m.x}
        value={rectangle.x}
        unit={unit}
        min={-Infinity}
        onChange={(x) => onChange({ x })}
      />
      <Measurement
        label={m.y}
        value={rectangle.y}
        unit={unit}
        min={-Infinity}
        onChange={(y) => onChange({ y })}
      />
    </div>
  )
}

export function DoorFields({
  room,
  door,
  visible,
  setVisible,
  onChange,
  unit,
  messages: m,
}: {
  room: Size
  door: Door
  visible: boolean
  setVisible: (visible: boolean) => void
  onChange: (door: Door) => void
  unit: Unit
  messages: Messages
}) {
  function update(patch: Partial<Door>) {
    onChange(fitDoor(room, { ...door, ...patch }))
  }

  return (
    <div className="grid gap-3">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={visible}
          onChange={(event) => setVisible(event.currentTarget.checked)}
        />
        {m.showDoor}
      </label>
      {visible && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Field label={m.wall}>
              <select
                className={selectClass}
                value={door.wall}
                onChange={(event) =>
                  update({ wall: event.currentTarget.value as Door["wall"] })
                }
              >
                {walls.map((wall) => (
                  <option value={wall} key={wall}>
                    {m[wall]}
                  </option>
                ))}
              </select>
            </Field>
            <Measurement
              label={m.width}
              value={door.width}
              unit={unit}
              min={1}
              onChange={(width) => update({ width })}
            />
            <Measurement
              label={m.offset}
              value={door.offset}
              unit={unit}
              min={0}
              onChange={(offset) => update({ offset })}
            />
            <Field label={m.hinge}>
              <select
                className={selectClass}
                value={door.hinge}
                onChange={(event) =>
                  update({ hinge: event.currentTarget.value as Door["hinge"] })
                }
              >
                <option value="start">{m.start}</option>
                <option value="end">{m.end}</option>
              </select>
            </Field>
          </div>
          <p className="text-xs text-muted-foreground">{m.offsetHint}</p>
        </>
      )}
    </div>
  )
}
