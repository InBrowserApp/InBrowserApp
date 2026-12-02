import { GridDrawingViewport } from "@workspace/ui/components/tool/grid-drawing-viewport"
import { gridPath, SYMBOLS, type Pattern, type Point } from "./pattern"
import type { Messages } from "./messages"

type ChartProps = {
  pattern: Pattern
  messages: Messages
  numbers: Intl.NumberFormat
  symbols: boolean
  panning: boolean
  zoom: number
  onPaint: (from: Point, to: Point, start: boolean) => void
}

export function Chart({
  pattern,
  messages,
  numbers,
  symbols,
  panning,
  zoom,
  onPaint,
}: ChartProps) {
  const { width, height, palette, cells } = pattern
  const strokes = palette.map(() => "")
  const marks = symbols
    ? cells.map((thread, index) =>
        thread ? (
          <text
            key={index}
            x={(index % width) + 0.5}
            y={Math.floor(index / width) + 0.53}
            dominantBaseline="central"
          >
            {SYMBOLS[thread - 1]}
          </text>
        ) : null
      )
    : null
  if (!symbols) {
    cells.forEach((thread, index) => {
      if (thread === 0) return
      const cx = index % width
      const cy = Math.floor(index / width)
      strokes[thread - 1] +=
        `M${cx + 0.19} ${cy + 0.19}l.62 .62m0 -.62l-.62 .62`
    })
  }

  function describeCell(x: number, y: number) {
    const current = cells[y * width + x]!
    const thread = palette[current - 1]
    return (
      <>
        {messages.position
          .replace("{column}", numbers.format(x + 1))
          .replace("{row}", numbers.format(y + 1))}
        {". "}
        {thread ? (
          <bdi>
            {thread.code ? `DMC ${thread.code}` : thread.hex} ·{" "}
            {SYMBOLS[current - 1]}
          </bdi>
        ) : (
          messages.emptyCell
        )}
      </>
    )
  }

  return (
    <GridDrawingViewport
      width={width}
      height={height}
      label={messages.chart}
      helpId="cross-stitch-chart-help"
      cellSize={25}
      surfaceClass="bg-[#faf4e8]"
      zoom={zoom}
      panning={panning}
      onPaint={onPaint}
      describeCell={describeCell}
    >
      <path d={gridPath(width, height)} stroke="#d1c7b6" strokeWidth="0.045" />
      <path
        d={gridPath(width, height, 10)}
        stroke="#9f8e77"
        strokeWidth="0.08"
      />
      {symbols ? (
        <g fill="#271f18" fontSize=".69" fontWeight="600" textAnchor="middle">
          {marks}
        </g>
      ) : (
        <g fill="none" strokeLinecap="round">
          {strokes.map(
            (d, index) =>
              d && (
                <g key={index}>
                  <path
                    d={d}
                    stroke="#575042"
                    strokeOpacity=".48"
                    strokeWidth=".215"
                  />
                  <path d={d} stroke={palette[index]!.hex} strokeWidth=".15" />
                </g>
              )
          )}
        </g>
      )}
    </GridDrawingViewport>
  )
}
