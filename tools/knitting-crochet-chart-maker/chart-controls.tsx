import type { FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { glyphAttributes } from "./chart-geometry"
import { symbols, MIN_SIZE, MAX_SIZE, type Mode, type Pattern } from "./pattern"
import type { Messages } from "./messages"

function Glyph({ mode, index }: { mode: Mode; index: number }) {
  return (
    <svg
      viewBox="0 0 1 1"
      aria-hidden="true"
      className="size-6 shrink-0 rounded-sm border border-stone-300 bg-[#fffefa]"
    >
      <path {...glyphAttributes(mode, index)} />
    </svg>
  )
}

export function StitchPalette({
  mode,
  selected,
  messages,
  onSelect,
}: {
  mode: Mode
  selected: number
  messages: Messages
  onSelect: (stitch: number) => void
}) {
  return (
    <div className="grid gap-2 border-t px-3 py-3 sm:px-4">
      <h3 className="text-sm font-medium">
        {mode === "knitting" ? messages.stitchPalette : messages.meshPalette}
      </h3>
      <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center">
        {symbols(mode).map(({ right }, index) => (
          <Button
            key={right}
            type="button"
            size="sm"
            variant={index === selected ? "secondary" : "outline"}
            className="h-auto min-h-9 text-start whitespace-normal"
            aria-pressed={index === selected}
            onClick={() => onSelect(index)}
          >
            <Glyph mode={mode} index={index} />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {messages[right]}
            </span>
          </Button>
        ))}
      </div>
    </div>
  )
}

export function ChartSettings({
  pattern,
  messages,
  onResize,
  onRound,
}: {
  pattern: Pattern
  messages: Messages
  onResize: (width: number, height: number) => void
  onRound: (round: boolean) => void
}) {
  function resize(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onResize(Number(form.get("width")), Number(form.get("height")))
  }

  const knitting = pattern.mode === "knitting"
  const showWrongSide = knitting && !pattern.inRound
  return (
    <aside className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground">
      <form
        key={`${pattern.width}x${pattern.height}`}
        className="grid gap-2.5"
        onSubmit={resize}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {(["width", "height"] as const).map((axis) => (
            <div key={axis} className="grid min-w-0 content-start gap-1.5">
              <Label htmlFor={`needle-${axis}`}>{messages[axis]}</Label>
              <Input
                id={`needle-${axis}`}
                name={axis}
                type="number"
                min={MIN_SIZE}
                max={MAX_SIZE}
                defaultValue={pattern[axis]}
                required
              />
            </div>
          ))}
        </div>
        <Button type="submit" variant="outline">
          {messages.resize}
        </Button>
      </form>
      {knitting && (
        <div className="grid gap-1.5">
          <Label htmlFor="needle-work">{messages.work}</Label>
          <select
            id="needle-work"
            className="min-h-9 w-full rounded-md border bg-background px-2 text-sm focus-visible:outline-2"
            value={pattern.inRound ? "round" : "flat"}
            onChange={(event) => onRound(event.target.value === "round")}
          >
            <option value="flat">{messages.flat}</option>
            <option value="round">{messages.round}</option>
          </select>
        </div>
      )}
      <div className="grid gap-2.5 border-t pt-4">
        <h2 className="text-sm font-semibold">{messages.legend}</h2>
        <table className="w-full table-fixed text-sm [overflow-wrap:anywhere]">
          <thead className="text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="pe-2 pb-1.5 text-start font-medium">
                {messages.symbol}
              </th>
              <th scope="col" className="pe-2 pb-1.5 text-start font-medium">
                {knitting ? messages.rightSide : messages.meshPalette}
              </th>
              {showWrongSide && (
                <th scope="col" className="pb-1.5 text-start font-medium">
                  {messages.wrongSide}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {symbols(pattern.mode).map(({ right, wrong }, index) => (
              <tr key={right} className="border-t">
                <td className="py-1.5 pe-2">
                  <Glyph mode={pattern.mode} index={index} />
                </td>
                <td className="py-1.5 pe-2">{messages[right]}</td>
                {showWrongSide && <td className="py-1.5">{messages[wrong]}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside>
  )
}
