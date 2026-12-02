import { useState, type FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus } from "@workspace/ui/icons"
import {
  countThreads,
  MAX_FABRIC,
  MAX_SIZE,
  MIN_SIZE,
  SYMBOLS,
  type Pattern,
  type Thread,
} from "./pattern"
import type { Messages } from "./messages"

function threadName(thread: Thread) {
  return thread.code ? `DMC ${thread.code}` : thread.hex
}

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
  const [custom, setCustom] = useState("#995244")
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
            disabled={pattern.palette.length === SYMBOLS.length}
            onClick={() => onAdd(custom)}
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {pattern.palette.map((thread, index) => {
          const active = value === index + 1
          return (
            <button
              key={index}
              type="button"
              aria-pressed={active}
              aria-label={threadName(thread)}
              title={threadName(thread)}
              className="grid size-9 shrink-0 place-items-center rounded-md border bg-background focus-visible:outline-2 aria-pressed:border-foreground aria-pressed:ring-1 aria-pressed:ring-foreground"
              onClick={() => onSelect(index + 1)}
            >
              <span
                aria-hidden="true"
                className="size-6 rounded-sm border border-black/25"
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
  lang,
  onResize,
  onFabric,
}: {
  pattern: Pattern
  messages: Messages
  lang: string
  onResize: (width: number, height: number) => void
  onFabric: (fabric: number) => void
}) {
  const { width, height, fabric } = pattern
  const length = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  function size(unit: "inch" | "centimeter", multiplier: number) {
    const formatter = new Intl.NumberFormat(lang, {
      style: "unit",
      unit,
      unitDisplay: "short",
      maximumFractionDigits: 2,
    })
    return (
      <bdi>
        {length.format((width * multiplier) / fabric)} ×{" "}
        {formatter.format((height * multiplier) / fabric)}
      </bdi>
    )
  }

  function resize(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    onResize(Number(fields.get("width")), Number(fields.get("height")))
  }

  return (
    <div className="grid gap-4">
      <form
        key={`${width}x${height}`}
        className="grid gap-2.5"
        onSubmit={resize}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <div className="grid min-w-0 content-start gap-1.5">
            <Label htmlFor="stitch-width">{messages.width}</Label>
            <Input
              id="stitch-width"
              name="width"
              type="number"
              min={MIN_SIZE}
              max={MAX_SIZE}
              defaultValue={width}
              required
            />
          </div>
          <div className="grid min-w-0 content-start gap-1.5">
            <Label htmlFor="stitch-height">{messages.height}</Label>
            <Input
              id="stitch-height"
              name="height"
              type="number"
              min={MIN_SIZE}
              max={MAX_SIZE}
              defaultValue={height}
              required
            />
          </div>
        </div>
        <Button type="submit" variant="outline" className="w-full">
          {messages.resize}
        </Button>
      </form>
      <div className="grid gap-1.5">
        <Label htmlFor="stitch-fabric">{messages.fabric}</Label>
        <div className="flex items-center gap-2">
          <Input
            key={fabric}
            id="stitch-fabric"
            className="w-20 shrink-0"
            type="number"
            min={1}
            max={MAX_FABRIC}
            defaultValue={fabric}
            aria-describedby="stitch-fabric-unit"
            onBlur={(event) => {
              const input = event.currentTarget
              if (input.validity.valid && input.value)
                onFabric(input.valueAsNumber)
              else input.value = String(fabric)
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur()
            }}
          />
          <span
            id="stitch-fabric-unit"
            className="text-xs text-muted-foreground"
          >
            {messages.fabricUnit}
          </span>
        </div>
      </div>
      <div className="grid gap-1 rounded-md border bg-muted/40 px-3 py-2.5">
        <p className="text-xs font-medium text-muted-foreground">
          {messages.finishedSize}
        </p>
        <output className="flex flex-wrap gap-x-3 gap-y-0.5 text-sm font-semibold tabular-nums">
          {size("inch", 1)}
          <span className="font-normal text-muted-foreground">
            {size("centimeter", 2.54)}
          </span>
        </output>
      </div>
    </div>
  )
}

export function ThreadKey({
  pattern,
  messages,
  numbers,
}: {
  pattern: Pattern
  messages: Messages
  numbers: Intl.NumberFormat
}) {
  const counts = countThreads(pattern)
  const used = pattern.palette.flatMap((thread, index) =>
    counts[index + 1]
      ? [{ thread, count: counts[index + 1]!, symbol: SYMBOLS[index] }]
      : []
  )

  return (
    <div className="grid gap-2.5 border-t pt-4">
      <h2 className="text-sm font-semibold">{messages.legend}</h2>
      {used.length > 0 ? (
        <div className="max-h-68 overflow-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="pb-1.5 text-start font-medium">
                  {messages.thread}
                </th>
                <th scope="col" className="pb-1.5 text-end font-medium">
                  {messages.count}
                </th>
              </tr>
            </thead>
            <tbody>
              {used.map(({ thread, count, symbol }) => (
                <tr key={symbol} className="border-t">
                  <td className="py-1.5">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="grid size-6 shrink-0 place-items-center rounded-sm border text-xs font-semibold"
                        style={{ backgroundColor: thread.hex + "32" }}
                      >
                        {symbol}
                      </span>
                      <bdi className="font-mono text-xs">
                        {threadName(thread)}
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
  )
}
