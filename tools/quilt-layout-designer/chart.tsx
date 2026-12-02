import { gridPath, type Point } from "@workspace/grid-drawing"
import { GridDrawingViewport } from "@workspace/ui/components/tool/grid-drawing-viewport"
import { decodeBlock, fabricCode, type Block, type Pattern } from "./pattern"
import { patches } from "./patches"
import type { Messages } from "./messages"

export function BlockPatches({
  block,
  palette,
}: {
  block: Block
  palette: string[]
}) {
  return patches(block).map(({ fabric, points }, index) => (
    <polygon
      key={index}
      points={points}
      fill={palette[fabric]}
      stroke="#29221a"
      strokeOpacity=".20"
      strokeWidth=".025"
    />
  ))
}

export function QuiltTop({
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
  const { width, height, cells, palette } = pattern
  function describeCell(x: number, y: number) {
    const block = decodeBlock(cells[y * width + x]!)
    return (
      <>
        {messages.position
          .replace("{column}", numbers.format(x + 1))
          .replace("{row}", numbers.format(y + 1))}
        {". "}
        {block ? (
          <>
            {messages[block.shape]} ·{" "}
            {messages.fabric.replace("{id}", fabricCode(block.first))}
            {block.shape === "hst" && (
              <>
                {" "}
                · {messages.fabric.replace("{id}", fabricCode(block.second))}
              </>
            )}
          </>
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
      helpId="quilt-chart-help"
      cellSize={66}
      surfaceClass="bg-[#fbf6eb]"
      zoom={zoom}
      panning={panning}
      onPaint={onPaint}
      describeCell={describeCell}
    >
      {cells.map((value, index) => {
        const block = decodeBlock(value)
        return (
          block && (
            <g
              key={index}
              transform={`translate(${index % width} ${Math.floor(index / width)})`}
            >
              <BlockPatches block={block} palette={palette} />
            </g>
          )
        )
      })}
      <path
        d={gridPath(width, height)}
        fill="none"
        stroke="#3c3932"
        strokeOpacity=".36"
        strokeWidth=".035"
      />
    </GridDrawingViewport>
  )
}
