import { useState, type FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus } from "@workspace/ui/icons"
import {
  MAX_BOARDS,
  MAX_COLORS,
  colorName,
  usedColors,
  type Pattern,
} from "./pattern"
import type { Messages } from "./messages"

export function Palette({
  pattern,
  value,
  messages,
  onSelect,
  onAdd,
}: {
  pattern: Pattern
  value: number
  messages: Messages
  onSelect: (thread: number) => void
  onAdd: (hex: string) => void
}) {
  const [custom, setCustom] = useState("#46a7cb")
  return (
    <div className="grid gap-2 border-t px-3 py-3 sm:px-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-medium">{messages.palette}</h3>
        <div className="flex items-center gap-1.5">
          <input
            type="color"
            aria-label={messages.customColor}
            className="h-8 w-9 cursor-pointer rounded-md border bg-background p-1"
            value={custom}
            onChange={(event) => setCustom(event.target.value)}
          />
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={messages.addColor}
            title={messages.addColor}
            disabled={pattern.palette.length === MAX_COLORS}
            onClick={() => onAdd(custom)}
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-8 gap-1 sm:flex sm:flex-wrap sm:gap-1.5">
        {pattern.palette.map((thread, index) => {
          const active = value === index + 1
          return (
            <button
              key={index}
              type="button"
              aria-pressed={active}
              aria-label={colorName(thread)}
              title={colorName(thread)}
              className="grid h-9 w-full shrink-0 place-items-center rounded-md border bg-background focus-visible:outline-2 aria-pressed:border-foreground aria-pressed:ring-1 aria-pressed:ring-foreground sm:w-9"
              onClick={() => onSelect(index + 1)}
            >
              <span
                aria-hidden="true"
                className="size-6 rounded-full border border-black/25"
                style={{ backgroundColor: thread.hex }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function PatternSettings({
  pattern,
  messages,
  numbers,
  onResize,
}: {
  pattern: Pattern
  messages: Messages
  numbers: Intl.NumberFormat
  onResize: (columns: number, rows: number) => void
}) {
  const choices = Array.from({ length: MAX_BOARDS }, (_, index) => index + 1)
  const count = usedColors(pattern)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onResize(Number(form.get("columns")), Number(form.get("rows")))
  }

  return (
    <aside className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground">
      <form
        className="grid gap-2.5"
        key={`${pattern.columns}x${pattern.rows}`}
        onSubmit={submit}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {(["columns", "rows"] as const).map((axis) => (
            <div key={axis} className="grid min-w-0 content-start gap-1.5">
              <Label htmlFor={`fuse-${axis}`}>{messages[axis]}</Label>
              <select
                id={`fuse-${axis}`}
                name={axis}
                className="min-h-9 rounded-md border bg-background px-2 text-sm focus-visible:outline-2"
                defaultValue={pattern[axis]}
              >
                {choices.map((value) => (
                  <option key={value} value={value}>
                    {numbers.format(value)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <Button type="submit" variant="outline">
          {messages.resize}
        </Button>
      </form>
      <div className="grid gap-2.5 border-t pt-4">
        <h2 className="text-sm font-semibold">{messages.legend}</h2>
        {count.length ? (
          <div className="max-h-80 overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr>
                  <th scope="col" className="pb-1.5 text-start font-medium">
                    {messages.color}
                  </th>
                  <th scope="col" className="pb-1.5 text-end font-medium">
                    {messages.beads}
                  </th>
                </tr>
              </thead>
              <tbody>
                {count.map(({ color, count }, index) => (
                  <tr key={index} className="border-t">
                    <td className="py-1.5">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="size-5 shrink-0 rounded-full border"
                          style={{ backgroundColor: color.hex }}
                        />
                        <bdi className="font-mono text-xs">
                          {colorName(color)}
                        </bdi>
                      </span>
                    </td>
                    <td className="py-1.5 text-end tabular-nums">
                      {numbers.format(count)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.empty}</p>
        )}
      </div>
    </aside>
  )
}
