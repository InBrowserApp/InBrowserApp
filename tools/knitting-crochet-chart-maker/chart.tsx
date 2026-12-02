import { gridPath, type Point } from "@workspace/grid-drawing"
import { GridDrawingViewport } from "@workspace/ui/components/tool/grid-drawing-viewport"
import { glyphAttributes, rowLabels, SIDE_GUTTER } from "./chart-geometry"
import { readsFromRight, symbols, type Pattern } from "./pattern"
import type { Messages } from "./messages"

export function Chart({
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
  const { width, height, mode, inRound, cells } = pattern

  function describeCell(x: number, y: number) {
    const row = height - y
    const key = symbols(mode)[cells[y * width + x]!]!
    return (
      <>
        {messages.position
          .replace("{column}", numbers.format(width - x))
          .replace("{row}", numbers.format(row))}
        {". "}
        {messages[readsFromRight(row, inRound) ? key.right : key.wrong]}
      </>
    )
  }

  return (
    <GridDrawingViewport
      width={width}
      height={height}
      label={messages.chart}
      helpId="needle-chart-help"
      cellSize={27}
      sideGutter={SIDE_GUTTER}
      surfaceClass="bg-[#fbf8f1]"
      zoom={zoom}
      panning={panning}
      onPaint={onPaint}
      describeCell={describeCell}
    >
      <rect
        width={width}
        height={height}
        fill="#fffefa"
        stroke="#a29a88"
        strokeWidth=".06"
      />
      <path d={gridPath(width, height)} stroke="#d2ccbe" strokeWidth=".047" />
      <g
        fill="#514938"
        fontSize=".46"
        fontWeight="600"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {rowLabels(pattern, { x: 0, y: 0, width, height }).map(
          ({ x, y, row }) => (
            <text key={row} x={x} y={y}>
              {numbers.format(row)}
            </text>
          )
        )}
      </g>
      {cells.map(
        (value, index) =>
          value !== 0 && (
            <path
              key={index}
              {...glyphAttributes(mode, value)}
              transform={`translate(${index % width} ${Math.floor(index / width)})`}
            />
          )
      )}
    </GridDrawingViewport>
  )
}
