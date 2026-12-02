import { useId, useMemo, useState } from "react"
import { gridPath, type Point } from "@workspace/grid-drawing"
import {
  DrawingHistory,
  DrawingTools,
  type DrawingTool,
} from "@workspace/ui/components/tool/grid-drawing-tools"
import { GridDrawingViewport } from "@workspace/ui/components/tool/grid-drawing-viewport"
import { Button } from "@workspace/ui/components/ui/button"
import { LayoutGrid, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { checkerboard, SpritePaths } from "./artwork"
import { Palette } from "./settings"
import type { Messages } from "./messages"
import type { Project } from "./project"

const ZOOM = [1, 1.5, 2, 3, 4, 6]

export function PixelCanvas({
  project,
  revision,
  index,
  tool,
  color,
  zoom,
  canUndo,
  canRedo,
  numbers,
  messages: m,
  onTool,
  onZoom,
  onTravel,
  onColor,
  onAdd,
  onPaint,
}: {
  project: Project
  revision: number
  index: number
  tool: DrawingTool
  color: number
  zoom: number
  canUndo: boolean
  canRedo: boolean
  numbers: Intl.NumberFormat
  messages: Messages
  onTool: (tool: DrawingTool) => void
  onZoom: (value: number) => void
  onTravel: (direction: "undo" | "redo") => void
  onColor: (color: number) => void
  onAdd: (hex: string) => void
  onPaint: (from: Point, to: Point, start: boolean) => void
}) {
  const { width, height, frames, palette } = project
  const active = frames[index]!
  const previous = frames[index - 1]
  const [grid, setGrid] = useState(true)
  const [guide, setGuide] = useState(false)
  const help = useId()
  const lines = useMemo(() => gridPath(width, height), [width, height])
  return (
    <section
      className="min-w-0 overflow-hidden rounded-xl border"
      aria-label={m.canvas}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <LayoutGrid
            className="size-4 text-muted-foreground"
            aria-hidden="true"
          />
          {m.canvas}
        </h2>
        <bdi className="text-xs text-muted-foreground tabular-nums">
          {numbers.format(width)} × {numbers.format(height)} px
        </bdi>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-t px-2 py-1.5 sm:px-3">
        <DrawingTools selected={tool} messages={m} onSelect={onTool} />
        <div className="flex flex-wrap items-center gap-1">
          <DrawingHistory
            messages={m}
            canUndo={canUndo}
            canRedo={canRedo}
            onTravel={onTravel}
          />
          <Button
            size="icon"
            variant="ghost"
            type="button"
            title={m.zoomOut}
            aria-label={m.zoomOut}
            disabled={zoom === 0}
            onClick={() => onZoom(zoom - 1)}
          >
            <ZoomOut aria-hidden="true" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            type="button"
            onClick={() => onZoom(0)}
          >
            {m.fit}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            type="button"
            title={m.zoomIn}
            aria-label={m.zoomIn}
            disabled={zoom === ZOOM.length - 1}
            onClick={() => onZoom(zoom + 1)}
          >
            <ZoomIn aria-hidden="true" />
          </Button>
        </div>
      </div>
      <Palette
        palette={palette}
        color={color}
        messages={m}
        onColor={onColor}
        onAdd={onAdd}
      />
      <GridDrawingViewport
        key={revision}
        width={width}
        height={height}
        label={m.canvas}
        helpId={help}
        cellSize={25}
        surfaceClass={checkerboard}
        zoom={ZOOM[zoom]!}
        panning={tool === "pan"}
        onPaint={onPaint}
        describeCell={(x, y) => {
          const value = active.cells[y * width + x]!
          return `${m.position.replace("{column}", numbers.format(x + 1)).replace("{row}", numbers.format(y + 1))} · ${value ? m.color.replace("{hex}", palette[value - 1]!) : m.transparent}`
        }}
      >
        {guide && previous && (
          <g opacity=".25" shapeRendering="crispEdges">
            <SpritePaths
              cells={previous.cells}
              width={width}
              palette={palette}
            />
          </g>
        )}
        <g shapeRendering="crispEdges">
          <SpritePaths cells={active.cells} width={width} palette={palette} />
        </g>
        {grid && (
          <path
            d={lines}
            fill="none"
            stroke="#64748b"
            strokeWidth=".55"
            opacity=".48"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </GridDrawingViewport>
      <div className="flex flex-wrap gap-x-4 gap-y-2 px-3 pt-2.5 text-xs font-medium">
        <label className="flex min-h-6 items-center gap-2">
          <input
            type="checkbox"
            className="size-4 accent-current"
            checked={grid}
            onChange={(event) => setGrid(event.currentTarget.checked)}
          />
          {m.grid}
        </label>
        <label className="flex min-h-6 items-center gap-2">
          <input
            type="checkbox"
            className="size-4 accent-current"
            checked={guide}
            onChange={(event) => setGuide(event.currentTarget.checked)}
          />
          {m.onion}
        </label>
      </div>
      <p id={help} className="px-3 pt-1.5 pb-2.5 text-xs text-muted-foreground">
        {m.canvasHelp}
      </p>
    </section>
  )
}
