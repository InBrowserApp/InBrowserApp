import { useState, type FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  BLOCK_SIZE_LIMITS,
  MAX_BLOCKS,
  UNITS,
  fabricCode,
  fabricCounts,
  finishedSize,
  type Pattern,
  type Unit,
} from "./pattern"
import type { Messages } from "./messages"

type SettingsProps = {
  pattern: Pattern
  messages: Messages
  lang: string
  onResize: (width: number, height: number, size: number, unit: Unit) => void
}

function DimensionsForm({ pattern, messages, lang, onResize }: SettingsProps) {
  const [unit, setUnit] = useState(pattern.unit)
  const [size, setSize] = useState(String(pattern.size))

  function changeUnit(next: Unit) {
    if (next === unit) return
    const value = Number(size)
    if (size && Number.isFinite(value)) {
      const converted = unit === "inch" ? value * 2.54 : value / 2.54
      setSize(String(Number(converted.toPrecision(12))))
    }
    setUnit(next)
  }

  function changeSize(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    onResize(
      Number(fields.get("width")),
      Number(fields.get("height")),
      Number(fields.get("size")),
      fields.get("unit") as Unit
    )
  }

  return (
    <form className="grid gap-2.5" onSubmit={changeSize}>
      <div className="grid grid-cols-2 items-end gap-2.5">
        {(["width", "height"] as const).map((axis) => (
          <div key={axis} className="grid min-w-0 content-start gap-1.5">
            <Label htmlFor={`quilt-${axis}`}>{messages[axis]}</Label>
            <Input
              id={`quilt-${axis}`}
              name={axis}
              type="number"
              min={1}
              max={MAX_BLOCKS}
              defaultValue={pattern[axis]}
              required
            />
          </div>
        ))}
        <div className="grid min-w-0 content-start gap-1.5">
          <Label htmlFor="quilt-size">{messages.size}</Label>
          <Input
            id="quilt-size"
            name="size"
            type="number"
            min={BLOCK_SIZE_LIMITS[unit].min}
            max={BLOCK_SIZE_LIMITS[unit].max}
            step="any"
            value={size}
            onChange={(event) => setSize(event.target.value)}
            required
          />
        </div>
        <div className="grid min-w-0 content-start gap-1.5">
          <Label htmlFor="quilt-unit">{messages.unit}</Label>
          <select
            id="quilt-unit"
            name="unit"
            value={unit}
            onChange={(event) => changeUnit(event.target.value as Unit)}
            className="min-h-9 min-w-0 rounded-md border bg-background px-2 text-sm focus-visible:outline-2"
          >
            {UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {
                  new Intl.NumberFormat(lang, {
                    style: "unit",
                    unit,
                    unitDisplay: "short",
                  })
                    .formatToParts(1)
                    .find((part) => part.type === "unit")!.value
                }
              </option>
            ))}
          </select>
        </div>
      </div>
      <Button type="submit" variant="outline">
        {messages.resize}
      </Button>
    </form>
  )
}

export function QuiltSettings({
  pattern,
  messages,
  lang,
  onResize,
}: SettingsProps) {
  const items = fabricCounts(pattern)
  const numbers = new Intl.NumberFormat(lang)
  return (
    <aside className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground">
      <DimensionsForm
        key={`${pattern.width}x${pattern.height}/${pattern.size}${pattern.unit}`}
        pattern={pattern}
        messages={messages}
        lang={lang}
        onResize={onResize}
      />
      <div className="grid gap-1 rounded-md border bg-muted/50 px-3 py-2.5">
        <p className="text-xs font-medium text-muted-foreground">
          {messages.finishedSize}
        </p>
        <output className="text-sm font-semibold tabular-nums" dir="auto">
          {finishedSize(pattern, lang)}
        </output>
      </div>
      <div className="grid gap-2.5 border-t pt-4">
        <h2 className="text-sm font-semibold">{messages.legend}</h2>
        {items.length ? (
          <table className="w-full table-fixed text-sm [overflow-wrap:anywhere]">
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th
                  scope="col"
                  className="w-[42%] pe-2 pb-1.5 text-start font-medium"
                >
                  {messages.fabrics}
                </th>
                <th scope="col" className="pb-1.5 text-end font-medium">
                  {messages.squares}
                </th>
                <th scope="col" className="pb-1.5 text-end font-medium">
                  {messages.triangles}
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ index, hex, squares, triangles }) => (
                <tr key={index} className="border-t">
                  <td className="py-1.5 pe-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="size-4 shrink-0 rounded-sm border"
                        style={{ backgroundColor: hex }}
                      />
                      {messages.fabric.replace("{id}", fabricCode(index))}
                    </span>
                  </td>
                  <td className="py-1.5 text-end tabular-nums">
                    {numbers.format(squares)}
                  </td>
                  <td className="py-1.5 text-end tabular-nums">
                    {numbers.format(triangles)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.empty}</p>
        )}
      </div>
    </aside>
  )
}
