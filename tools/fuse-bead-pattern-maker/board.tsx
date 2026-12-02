import { useId } from "react"
import { GridDrawingViewport } from "@workspace/ui/components/tool/grid-drawing-viewport"
import { gridPath, type Point } from "@workspace/grid-drawing"
import { PEGS, colorName, type Pattern } from "./pattern"
import type { Messages } from "./messages"

export function Board({
  pattern,
  messages,
  numbers,
  zoom,
  panning,
  onPaint,
}: {
  pattern: Pattern
  messages: Messages
  numbers: Intl.NumberFormat
  zoom: number
  panning: boolean
  onPaint: (from: Point, to: Point, start: boolean) => void
}) {
  const backdrop = useId()
  const width = pattern.columns * PEGS
  const height = pattern.rows * PEGS

  function describeCell(x: number, y: number) {
    const color = pattern.palette[pattern.cells[y * width + x]! - 1]
    return (
      <>
        {messages.position
          .replace("{column}", numbers.format(x + 1))
          .replace("{row}", numbers.format(y + 1))}
        {". "}
        {color ? <bdi>{colorName(color)}</bdi> : messages.emptyCell}
      </>
    )
  }

  return (
    <GridDrawingViewport
      width={width}
      height={height}
      label={messages.board}
      helpId="fuse-board-help"
      cellSize={21}
      surfaceClass="bg-[#eaf4f7]"
      zoom={zoom}
      panning={panning}
      onPaint={onPaint}
      describeCell={describeCell}
    >
      <defs>
        <pattern
          id={backdrop}
          width="1"
          height="1"
          patternUnits="userSpaceOnUse"
        >
          <circle cx=".5" cy=".5" r=".10" fill="#8facb8" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill={`url(#${backdrop})`} />
      <path
        d={gridPath(width, height, PEGS)}
        stroke="#51788b"
        strokeWidth=".11"
      />
      {pattern.cells.map((bead, index) =>
        bead > 0 ? (
          <g key={index}>
            <circle
              cx={(index % width) + 0.5}
              cy={Math.floor(index / width) + 0.5}
              r=".44"
              fill={pattern.palette[bead - 1]!.hex}
              stroke="#314852"
              strokeWidth=".035"
            />
            <circle
              cx={(index % width) + 0.5}
              cy={Math.floor(index / width) + 0.5}
              r=".13"
              fill="#eaf4f7"
              stroke="#314852"
              strokeWidth=".028"
            />
          </g>
        ) : null
      )}
    </GridDrawingViewport>
  )
}
