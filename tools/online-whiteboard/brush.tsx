import { Button } from "@workspace/ui/components/ui/button"
import {
  Pencil,
  Eraser,
  Minus,
  MoveUpRight,
  Square,
  Circle,
} from "@workspace/ui/icons"
import { inks, sizes, type Tool } from "./core/board"
import type { Messages } from "./client"
const tools = {
  pen: Pencil,
  eraser: Eraser,
  line: Minus,
  arrow: MoveUpRight,
  rectangle: Square,
  ellipse: Circle,
}

export type Brush = {
  tool: Tool
  ink: keyof typeof inks
  size: keyof typeof sizes
}
export function BrushControls({
  m,
  brush,
  set,
}: {
  m: Messages
  brush: Brush
  set: (next: Brush) => void
}) {
  const { tool, ink, size } = brush
  return (
    <>
      <div role="group" aria-label={m.tools} className="flex flex-wrap gap-0.5">
        {(Object.keys(tools) as Tool[]).map((k) => {
          const Icon = tools[k]
          return (
            <Button
              key={k}
              size="icon"
              className="size-10"
              title={m[k]}
              aria-label={m[k]}
              aria-pressed={tool === k}
              variant={tool === k ? "default" : "ghost"}
              onClick={() => set({ ...brush, tool: k })}
            >
              <Icon />
            </Button>
          )
        })}
      </div>
      <div role="group" aria-label={m.color} className="flex">
        {(Object.keys(inks) as (keyof typeof inks)[]).map((k) => (
          <Button
            key={k}
            variant="ghost"
            size="icon"
            className="size-9"
            title={m[k]}
            aria-label={m[k]}
            aria-pressed={ink === k && tool !== "eraser"}
            onClick={() => {
              set({ ...brush, ink: k, tool: tool === "eraser" ? "pen" : tool })
            }}
          >
            <span
              className="size-5 rounded-full border border-white/50 in-aria-pressed:ring-2 in-aria-pressed:ring-foreground in-aria-pressed:ring-offset-2 in-aria-pressed:ring-offset-background"
              style={{ backgroundColor: inks[k] }}
            />
          </Button>
        ))}
      </div>
      <select
        className="h-10 max-w-full min-w-0 rounded-lg border border-input bg-background px-2 text-sm dark:scheme-dark"
        aria-label={m.width}
        value={size}
        onChange={(e) =>
          set({ ...brush, size: e.target.value as keyof typeof sizes })
        }
      >
        {(Object.keys(sizes) as (keyof typeof sizes)[]).map((k) => (
          <option key={k} value={k}>
            {m[k]}
          </option>
        ))}
      </select>
    </>
  )
}
