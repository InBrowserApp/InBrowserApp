import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus } from "@workspace/ui/icons"
import { MAX_COLORS, MAX_SIZE } from "./project"
import type { Messages } from "./messages"

export function Palette({
  palette,
  color,
  messages: m,
  onColor,
  onAdd,
}: {
  palette: string[]
  color: number
  messages: Messages
  onColor: (index: number) => void
  onAdd: (hex: string) => void
}) {
  const [custom, setCustom] = useState("#6fcbd1")
  return (
    <div
      className="flex min-w-0 flex-wrap items-center gap-2 border-t px-3 py-2.5"
      role="group"
      aria-label={m.palette}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-1">
        {palette.map((hex, index) => (
          <button
            key={index}
            type="button"
            style={{ background: hex }}
            aria-label={m.color.replace("{hex}", hex)}
            title={hex}
            className="size-7 shrink-0 rounded-md border border-black/15 ring-offset-1 ring-offset-background focus-visible:outline-2 aria-pressed:ring-2 aria-pressed:ring-foreground sm:size-8"
            aria-pressed={index + 1 === color}
            onClick={() => onColor(index + 1)}
          />
        ))}
      </div>
      <div className="ms-auto flex shrink-0 items-center gap-1.5">
        <input
          type="color"
          value={custom}
          aria-label={m.customColor}
          title={m.customColor}
          className="h-8 w-10 cursor-pointer rounded-md border bg-background p-1"
          onChange={(event) => setCustom(event.currentTarget.value)}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-8"
          aria-label={m.addColor}
          title={m.addColor}
          disabled={palette.length === MAX_COLORS}
          onClick={() => onAdd(custom)}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}

export function CanvasSize({
  width,
  height,
  messages: m,
  onResize,
}: {
  width: number
  height: number
  messages: Messages
  onResize: (width: number, height: number) => void
}) {
  const original = `${width}x${height}`
  const current = { original, width: String(width), height: String(height) }
  const [draft, setDraft] = useState(current)
  const values = draft.original === original ? draft : current
  const w = Number(values.width)
  const h = Number(values.height)
  const valid = [w, h].every(
    (value) => Number.isInteger(value) && value >= 1 && value <= MAX_SIZE
  )
  return (
    <form
      aria-label={m.canvasSize}
      className="grid min-w-0 gap-2.5 rounded-xl border p-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (valid) onResize(w, h)
      }}
    >
      <h2 className="text-sm font-semibold">{m.canvasSize}</h2>
      <div className="grid grid-cols-2 gap-2">
        {(["width", "height"] as const).map((dimension) => (
          <label
            key={dimension}
            className="grid min-w-0 gap-1 self-end text-xs font-medium"
          >
            {m[dimension]}
            <Input
              type="number"
              min={1}
              max={MAX_SIZE}
              step={1}
              inputMode="numeric"
              value={values[dimension]}
              onChange={(event) =>
                setDraft({ ...values, [dimension]: event.currentTarget.value })
              }
              className="min-w-0 tabular-nums"
            />
          </label>
        ))}
      </div>
      <Button
        type="submit"
        variant="outline"
        disabled={!valid || (w === width && h === height)}
        className="h-auto min-h-9 whitespace-normal"
      >
        {m.resize}
      </Button>
    </form>
  )
}
