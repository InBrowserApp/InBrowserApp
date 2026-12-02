import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, RotateCw } from "@workspace/ui/icons"
import { BlockPatches } from "./chart"
import { MAX_FABRICS, fabricCode, type Block } from "./pattern"
import type { Messages } from "./messages"

export function QuiltBrush({
  block,
  palette,
  messages,
  onShape,
  onRotate,
  onFabric,
  onColor,
  onAdd,
}: {
  block: Block
  palette: string[]
  messages: Messages
  onShape: (shape: Block["shape"]) => void
  onRotate: () => void
  onFabric: (which: "first" | "second", index: number) => void
  onColor: (index: number, hex: string) => void
  onAdd: (hex: string) => void
}) {
  const [custom, setCustom] = useState("#b08e6d")

  return (
    <div className="grid gap-3 border-t px-3 py-3 sm:px-4">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={messages.shape}
      >
        {(["square", "hst"] as const).map((shape) => (
          <Button
            key={shape}
            type="button"
            variant={shape === block.shape ? "secondary" : "outline"}
            className="h-auto min-h-9 text-start whitespace-normal"
            aria-pressed={shape === block.shape}
            size="sm"
            onClick={() => onShape(shape)}
          >
            <svg
              viewBox="0 0 1 1"
              aria-hidden="true"
              className="size-5 shrink-0 rounded-sm border"
            >
              <BlockPatches
                palette={palette}
                block={
                  shape === "square"
                    ? { shape, first: block.first }
                    : {
                        shape,
                        first: block.first,
                        second: block.shape === "hst" ? block.second : 0,
                        rotation: block.shape === "hst" ? block.rotation : 0,
                      }
                }
              />
            </svg>
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {messages[shape]}
            </span>
          </Button>
        ))}
        {block.shape === "hst" && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRotate}
            title={messages.rotate}
            aria-label={messages.rotate}
          >
            <RotateCw aria-hidden="true" />
          </Button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:items-start">
        {(["first", "second"] as const).map((which) => {
          if (which === "second" && block.shape === "square") return null
          const fabric =
            which === "first"
              ? block.first
              : block.shape === "hst"
                ? block.second
                : 0
          return (
            <div key={which} className="grid min-w-0 gap-1 sm:min-w-32">
              <Label htmlFor={`quilt-${which}`}>
                {which === "first" ? messages.primary : messages.secondary}
              </Label>
              <div className="flex min-w-0 items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded-sm border"
                  style={{ backgroundColor: palette[fabric] }}
                />
                <select
                  id={`quilt-${which}`}
                  className="min-h-9 min-w-0 flex-1 rounded-md border bg-background px-2 text-sm focus-visible:outline-2"
                  value={fabric}
                  onChange={(event) =>
                    onFabric(which, Number(event.target.value))
                  }
                >
                  {palette.map((_, index) => (
                    <option key={index} value={index}>
                      {messages.fabric.replace("{id}", fabricCode(index))}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-medium">{messages.fabrics}</h3>
        <div className="flex items-center gap-1.5">
          <input
            type="color"
            value={custom}
            onChange={(event) => setCustom(event.target.value)}
            className="h-8 w-9 cursor-pointer rounded-md border bg-background p-1"
            aria-label={messages.customColor}
          />
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            disabled={palette.length === MAX_FABRICS}
            title={messages.addColor}
            aria-label={messages.addColor}
            onClick={() => onAdd(custom)}
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-8 gap-1 sm:flex sm:flex-wrap sm:gap-2">
        {palette.map((hex, index) => (
          <label
            key={index}
            className="grid min-w-0 justify-items-center gap-0.5 text-xs text-muted-foreground"
          >
            <input
              type="color"
              value={hex}
              onChange={(event) => onColor(index, event.target.value)}
              className="h-8 w-full min-w-0 cursor-pointer rounded-md border bg-background p-1 sm:w-9"
              aria-label={messages.editColor.replace("{id}", fabricCode(index))}
            />
            <span aria-hidden="true">{fabricCode(index)}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
