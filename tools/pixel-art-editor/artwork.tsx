import { memo, useMemo } from "react"

function colorPaths(cells: number[], width: number, colors: number) {
  const paths = Array<string>(colors).fill("")
  let index = 0
  while (index < cells.length) {
    const x = index % width
    const color = cells[index]!
    let run = 1
    while (x + run < width && cells[index + run] === color) run++
    if (color > 0) {
      paths[color - 1] =
        paths[color - 1]! +
        `M${x} ${Math.floor(index / width)}h${run}v1h-${run}z`
    }
    index += run
  }
  return paths
}

export const SpritePaths = memo(function SpritePaths({
  cells,
  width,
  palette,
}: {
  cells: number[]
  width: number
  palette: string[]
}) {
  const paths = useMemo(
    () => colorPaths(cells, width, palette.length),
    [cells, width, palette.length]
  )
  return paths.map((path, index) =>
    path ? <path key={index} d={path} fill={palette[index]!} /> : null
  )
})

export const checkerboard =
  "bg-[repeating-conic-gradient(var(--color-background)_0%_25%,var(--color-muted)_0%_50%)] [background-size:16px_16px]"

export function SpriteThumbnail({
  width,
  height,
  cells,
  palette,
}: {
  width: number
  height: number
  cells: number[]
  palette: string[]
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className="block size-full"
      shapeRendering="crispEdges"
    >
      <SpritePaths cells={cells} width={width} palette={palette} />
    </svg>
  )
}
