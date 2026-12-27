import type { Plan } from "./plan"

export const colors = { sashing: "#156b70", squares: "#dc843b" }

function rectangle(x: number, y: number, w: number, h: number) {
  return `M${x} ${y}h${w}v${h}h-${w}Z`
}

export function Preview({ plan, label }: { plan: Plan; label: string }) {
  const {
    columns,
    rows,
    width,
    height,
    gap,
    frame,
    across,
    down,
    finishedWidth,
    finishedHeight,
    stones,
  } = plan
  const offset = frame ? gap : 0
  const stepX = width + gap,
    stepY = height + gap
  // Batch by fill so the largest grid still renders just a few SVG paths.
  let blocks = "",
    diamonds = "",
    centers = "",
    squares = ""
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const left = i * stepX + offset,
        top = j * stepY + offset
      const midX = left + width / 2,
        midY = top + height / 2
      blocks += rectangle(left, top, width, height)
      diamonds += `M${left} ${midY}L${midX} ${top} ${left + width} ${midY} ${midX} ${top + height}Z`
      centers += rectangle(
        left + width / 4,
        top + height / 4,
        width / 2,
        height / 2
      )
    }
  }
  if (stones) {
    for (let j = 0; j < down; j++) {
      for (let i = 0; i < across; i++) {
        squares += rectangle(
          i * stepX + (frame ? 0 : width),
          j * stepY + (frame ? 0 : height),
          gap,
          gap
        )
      }
    }
  }
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={[0, 0, finishedWidth, finishedHeight].join(" ")}
      className="mx-auto max-h-64 w-full"
      direction="ltr"
    >
      <rect
        width={finishedWidth}
        height={finishedHeight}
        fill={colors.sashing}
      />
      <path d={blocks} fill="#fff0d4" />
      <path d={diamonds} fill="#e4bc94" />
      <path d={centers} fill="#fffaf2" />
      {squares && <path d={squares} fill={colors.squares} />}
    </svg>
  )
}
