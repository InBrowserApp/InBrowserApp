import { Button } from "@workspace/ui/components/ui/button"
import {
  Eraser,
  Hand,
  PaintBucket,
  Pencil,
  Redo2,
  Undo2,
} from "@workspace/ui/icons"

const TOOLS = [
  ["pencil", Pencil],
  ["eraser", Eraser],
  ["fill", PaintBucket],
  ["pan", Hand],
] as const

export type DrawingTool = (typeof TOOLS)[number][0]

export function DrawingTools({
  selected,
  messages,
  onSelect,
}: {
  selected: DrawingTool
  messages: Record<DrawingTool, string>
  onSelect: (tool: DrawingTool) => void
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      {TOOLS.map(([key, Icon]) => (
        <Button
          key={key}
          type="button"
          size="sm"
          className="h-9"
          variant={key === selected ? "secondary" : "ghost"}
          aria-pressed={key === selected}
          onClick={() => onSelect(key)}
        >
          <Icon aria-hidden="true" /> {messages[key]}
        </Button>
      ))}
    </div>
  )
}

const DIRECTIONS = [
  ["undo", Undo2],
  ["redo", Redo2],
] as const
type Direction = (typeof DIRECTIONS)[number][0]

export function DrawingHistory({
  messages,
  canUndo,
  canRedo,
  onTravel,
}: {
  messages: Record<Direction, string>
  canUndo: boolean
  canRedo: boolean
  onTravel: (direction: Direction) => void
}) {
  return (
    <div className="inline-flex shrink-0 gap-1">
      {DIRECTIONS.map(([direction, Icon]) => (
        <Button
          key={direction}
          type="button"
          size="icon"
          variant="ghost"
          disabled={direction === "undo" ? !canUndo : !canRedo}
          title={messages[direction]}
          aria-label={messages[direction]}
          onClick={() => onTravel(direction)}
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </div>
  )
}
