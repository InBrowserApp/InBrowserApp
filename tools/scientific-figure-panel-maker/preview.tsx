import { barInset, figureWidth } from "./figure"
import type { arrangeFigure } from "./figure"
import type { RefObject } from "react"

type Figure = ReturnType<typeof arrangeFigure>

function ScaleBar({
  x,
  y,
  width,
  label,
}: {
  x: number
  y: number
  width: number
  label: string
}) {
  return (
    <g>
      <text
        x={x + width / 2}
        y={y - 8}
        textAnchor="middle"
        fill="#fff"
        stroke="#101216"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
        fontSize="15"
        fontWeight="650"
        direction="ltr"
      >
        {label}
      </text>
      <rect
        x={x}
        y={y}
        width={width}
        height="4"
        fill="#fff"
        stroke="#101216"
        strokeWidth="1"
      />
    </g>
  )
}

export function FigurePreview({
  figure,
  svg,
  active,
  select,
  format,
  title,
}: {
  figure: Figure
  svg: RefObject<SVGSVGElement | null>
  active: number
  select: (id: number) => void
  format: (value: number) => string
  title: string
}) {
  return (
    <svg
      ref={svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${figureWidth} ${figure.height}`}
      width={figureWidth}
      height={figure.height}
      className="block h-auto w-full bg-white"
      role="img"
      aria-label={title}
      fontFamily="Arial, system-ui, sans-serif"
      direction="ltr"
    >
      <title>{title}</title>
      <rect width={figureWidth} height={figure.height} fill="#fff" />
      {figure.tiles.map(
        ({ panel, letter, labelX, labelY, x, y, width, height, bar }) => (
          <g
            key={panel.id}
            className="cursor-pointer"
            role="presentation"
            onClick={() => select(panel.id)}
          >
            {active === panel.id && (
              <rect
                data-preview=""
                x={x - 3}
                y={y - 3}
                width={width + 6}
                height={height + 6}
                fill="none"
                stroke="#2962ad"
                strokeWidth="2"
                rx="2"
              />
            )}
            <text
              x={labelX}
              y={labelY}
              fill="#151e2b"
              fontWeight="700"
              fontSize="26"
            >
              {letter}
            </text>
            <image href={panel.src} x={x} y={y} width={width} height={height} />
            {bar && !("issue" in bar) && (
              <ScaleBar
                x={
                  x +
                  width -
                  bar.width -
                  Math.min(barInset, (width - bar.width) / 2)
                }
                y={y + height + (height >= 40 ? -barInset : 24)}
                width={bar.width}
                label={`${format(bar.length)} ${bar.unit}`}
              />
            )}
          </g>
        )
      )}
    </svg>
  )
}
