import { useId, type ReactNode } from "react"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Switch } from "@workspace/ui/components/ui/switch"

import { gridSize, grids, type Grid, type Settings } from "./core/layout"
import type { Messages } from "./messages"

function SheetSelect<T extends string>({
  label,
  value,
  choices,
  direction,
  onChange,
}: {
  label: string
  value: T
  choices: readonly (readonly [T, ReactNode])[]
  direction: "ltr" | "rtl"
  onChange: (value: T) => void
}) {
  const id = useId()
  return (
    <Field className="gap-2">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select
        dir={direction}
        value={value}
        onValueChange={(key) => onChange(key as T)}
      >
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {choices.map(([key, title]) => (
            <SelectItem key={key} value={key}>
              {title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

function SheetSettings({
  settings,
  messages: m,
  direction,
  number,
  update,
}: {
  settings: Settings
  messages: Messages
  direction: "ltr" | "rtl"
  number: Intl.NumberFormat
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void
}) {
  const names = useId()
  const gridChoices = (Object.keys(grids) as Grid[]).map((grid) => {
    const { columns, rows } = gridSize(grid, settings.orientation)
    return [
      grid,
      <bdi key={grid} dir="ltr">
        {number.format(columns)} × {number.format(rows)}
      </bdi>,
    ] as const
  })

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      <SheetSelect
        label={m.paper}
        value={settings.paper}
        choices={[
          ["a4", "A4"],
          ["letter", m.letter],
        ]}
        direction={direction}
        onChange={(value) => update("paper", value)}
      />
      <SheetSelect
        label={m.orientation}
        value={settings.orientation}
        choices={[
          ["portrait", m.portrait],
          ["landscape", m.landscape],
        ]}
        direction={direction}
        onChange={(value) => update("orientation", value)}
      />
      <SheetSelect
        label={m.grid}
        value={settings.grid}
        choices={gridChoices}
        direction={direction}
        onChange={(value) => update("grid", value)}
      />
      <SheetSelect
        label={m.order}
        value={settings.order}
        choices={[
          ["addedOrder", m.addedOrder],
          ["filenameOrder", m.filenameOrder],
        ]}
        direction={direction}
        onChange={(value) => update("order", value)}
      />
      <Field orientation="horizontal" className="justify-between gap-3">
        <FieldLabel htmlFor={names}>{m.showNames}</FieldLabel>
        <Switch
          id={names}
          checked={settings.showNames}
          onCheckedChange={(value) => update("showNames", value)}
        />
      </Field>
    </div>
  )
}

export { SheetSettings }
