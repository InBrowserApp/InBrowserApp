export { makeHistory, reduceHistory } from "./history"

export type Point = { x: number; y: number }

export function paintLine(
  source: number[],
  width: number,
  start: Point,
  end: Point,
  thread: number
) {
  let { x, y } = start
  const dx = Math.abs(end.x - x)
  const dy = -Math.abs(end.y - y)
  const stepX = x < end.x ? 1 : -1
  const stepY = y < end.y ? 1 : -1
  let error = dx + dy
  let cells = source
  while (true) {
    const index = y * width + x
    if (cells[index] !== thread) {
      if (cells === source) cells = cells.slice()
      cells[index] = thread
    }
    if (x === end.x && y === end.y) break
    const doubled = 2 * error
    if (doubled >= dy) {
      error += dy
      x += stepX
    }
    if (doubled <= dx) {
      error += dx
      y += stepY
    }
  }

  return cells
}

export function fillArea(
  source: number[],
  width: number,
  height: number,
  point: Point,
  thread: number
) {
  const first = point.y * width + point.x
  const previous = source[first]!
  if (previous === thread) return source

  const cells = source.slice()
  const stack = [first]
  cells[first] = thread
  function visit(index: number) {
    if (cells[index] === previous) {
      cells[index] = thread
      stack.push(index)
    }
  }

  while (stack.length > 0) {
    const index = stack.pop()!
    const x = index % width
    if (x > 0) visit(index - 1)
    if (x < width - 1) visit(index + 1)
    if (index >= width) visit(index - width)
    if (index < (height - 1) * width) visit(index + width)
  }
  return cells
}

export function gridPath(
  width: number,
  height: number,
  step = 1,
  origin: Point = { x: 0, y: 0 }
) {
  const lines: string[] = []
  for (let x = step - (origin.x % step); x < width; x += step)
    lines.push(`M${x} 0v${height}`)
  for (let y = step - (origin.y % step); y < height; y += step)
    lines.push(`M0 ${y}h${width}`)
  return lines.join("")
}
