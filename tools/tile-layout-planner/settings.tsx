import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronDown, RotateCw } from "@workspace/ui/icons"
import {
  ALIGNMENTS,
  changeUnit,
  PATTERN_ROWS,
  UNITS,
  type Dimensions,
  type Draft,
  type Pattern,
  type Unit,
} from "./measurements"
import type { Messages } from "./messages"

export function LayoutSettings({
  draft,
  onChange,
  messages: m,
}: {
  draft: Draft
  onChange: (draft: Draft) => void
  messages: Messages
}) {
  const id = useId()
  const dimension = (key: Dimensions) => (
    <label
      htmlFor={`${id}-${key}`}
      className="grid min-w-0 gap-1.5 self-end text-sm font-medium"
    >
      {m[key]}
      <Input
        id={`${id}-${key}`}
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        className="h-10 min-w-0 tabular-nums"
        value={draft[key]}
        onChange={(event) =>
          onChange({ ...draft, [key]: event.currentTarget.value })
        }
      />
    </label>
  )

  function choices<Key extends "pattern" | "alignment">(
    key: Key,
    options: readonly Draft[Key][]
  ) {
    return (
      <fieldset className="min-w-0 space-y-2 border-t pt-2">
        <legend className="pe-2 text-sm font-semibold">{m[key]}</legend>
        <div className="flex flex-wrap gap-1.5">
          {options.map((option) => {
            const selected = draft[key] === option
            return (
              <Button
                type="button"
                size="sm"
                key={option}
                variant={selected ? "default" : "outline"}
                aria-pressed={selected}
                onClick={() => onChange({ ...draft, [key]: option })}
                className="min-h-9"
              >
                {m[option]}
              </Button>
            )
          })}
        </div>
      </fieldset>
    )
  }

  return (
    <section
      className="min-w-0 space-y-4 rounded-xl border p-4 lg:row-span-2"
      aria-labelledby={`${id}-settings`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={`${id}-settings`} className="text-sm font-semibold">
          {m.settings}
        </h2>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          {m.unit}
          <span className="relative">
            <select
              className="h-9 appearance-none rounded-md border bg-background ps-2 pe-7 text-sm font-medium text-foreground focus-visible:outline-ring"
              value={draft.unit}
              onChange={(event) =>
                onChange(changeUnit(draft, event.currentTarget.value as Unit))
              }
            >
              {(Object.keys(UNITS) as Unit[]).map((unit) => (
                <option key={unit} value={unit}>
                  {m[unit]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute end-2 top-3 size-3.5"
              aria-hidden="true"
            />
          </span>
        </label>
      </div>
      <fieldset className="min-w-0 space-y-2 border-t pt-2">
        <legend className="pe-2 text-sm font-semibold">{m.surface}</legend>
        <div className="grid grid-cols-2 gap-2">
          {dimension("width")}
          {dimension("height")}
        </div>
      </fieldset>
      <fieldset className="min-w-0 space-y-2 border-t pt-2">
        <legend className="pe-2 text-sm font-semibold">{m.tile}</legend>
        <div className="grid grid-cols-2 gap-2">
          {dimension("tileWidth")}
          {dimension("tileHeight")}
        </div>
        <div className="grid grid-cols-2 items-end gap-2">
          {dimension("grout")}
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-10 min-w-0 justify-start gap-1.5 px-2 py-2 text-xs whitespace-normal"
            onClick={() =>
              onChange({
                ...draft,
                tileWidth: draft.tileHeight,
                tileHeight: draft.tileWidth,
              })
            }
          >
            <RotateCw className="size-4 shrink-0" aria-hidden="true" />
            {m.rotate}
          </Button>
        </div>
      </fieldset>
      {choices("pattern", Object.keys(PATTERN_ROWS) as Pattern[])}
      {choices("alignment", ALIGNMENTS)}
    </section>
  )
}
