import type { Plan } from "./plan"

export const colors = { sashing: "#156b70", squares: "#dc843b" }

function rectangle(x: number, y: number, w: number, h: number) {
  return "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "Z"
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
  const x = (i: number) => i * (width + gap) + offset
  const y = (j: number) => j * (height + gap) + offset
  const sx = (i: number) => i * (width + gap) + (frame ? 0 : width)
  const sy = (j: number) => j * (height + gap) + (frame ? 0 : height)
  // Batch by fill so the largest grid still renders just a few SVG paths.
  let blocks = "",
    diamonds = "",
    centers = "",
    sashing = "",
    squares = ""
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const left = x(i),
        top = y(j)
      blocks += rectangle(left, top, width, height)
      diamonds +=
        "M" +
        left +
        " " +
        (top + height / 2) +
        "L" +
        (left + width / 2) +
        " " +
        top +
        " " +
        (left + width) +
        " " +
        (top + height / 2) +
        " " +
        (left + width / 2) +
        " " +
        (top + height) +
        "Z"
      centers += rectangle(
        left + width / 4,
        top + height / 4,
        width / 2,
        height / 2
      )
    }
    for (let i = 0; i < across; i++)
      sashing += rectangle(sx(i), y(j), gap, height)
  }
  for (let j = 0; j < down; j++) {
    if (!stones) {
      sashing += rectangle(0, sy(j), finishedWidth, gap)
      continue
    }
    for (let i = 0; i < columns; i++)
      sashing += rectangle(x(i), sy(j), width, gap)
    for (let i = 0; i < across; i++)
      squares += rectangle(sx(i), sy(j), gap, gap)
  }
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={[0, 0, finishedWidth, finishedHeight].join(" ")}
      className="mx-auto max-h-64 w-full"
      direction="ltr"
    >
      <path d={blocks} fill="#fff0d4" />
      <path d={diamonds} fill="#e4bc94" />
      <path d={centers} fill="#fffaf2" />
      <path d={sashing} fill={colors.sashing} />
      {squares && <path d={squares} fill={colors.squares} />}
    </svg>
  )
}
