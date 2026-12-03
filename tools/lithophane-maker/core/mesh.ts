import { BufferAttribute, BufferGeometry, Mesh } from "three"
import { exportStl } from "@workspace/model-mesh/stl-export"
import { thicknessAt } from "./thickness"

export type PhotoGrid = {
  columns: number
  rows: number
  brightness: Uint8Array
}

export type Panel = {
  width: number
  height: number
  minimum: number
  maximum: number
}

export function createLithophaneStl(grid: PhotoGrid, panel: Panel) {
  const { columns, rows, brightness } = grid
  const { width, height, minimum, maximum } = panel
  const lastColumn = columns - 1
  const lastRow = rows - 1
  const surfaceVertices = brightness.length
  const perimeter: number[] = []

  // Follow the rim counterclockwise as seen from the raised face.
  for (let x = lastColumn; x > 0; x--) perimeter.push(x)
  for (let y = 0; y < lastRow; y++) perimeter.push(y * columns)
  for (let x = 0; x < lastColumn; x++) perimeter.push(lastRow * columns + x)
  for (let y = lastRow; y > 0; y--) perimeter.push(y * columns + lastColumn)

  const backCenter = surfaceVertices + perimeter.length
  const positions = new Float32Array((backCenter + 1) * 3)
  const triangles: number[] = []

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const point = y * columns + x
      positions[3 * point] = (x / lastColumn) * width
      positions[3 * point + 1] = (1 - y / lastRow) * height
      positions[3 * point + 2] = thicknessAt(
        brightness[point]!,
        minimum,
        maximum
      )
    }
  }

  for (let y = 0; y < lastRow; y++) {
    for (let x = 0; x < lastColumn; x++) {
      const a = y * columns + x
      const b = a + 1
      const c = a + columns
      const d = c + 1
      triangles.push(a, c, b, b, c, d)
    }
  }

  for (const [index, top] of perimeter.entries()) {
    const bottom = surfaceVertices + index
    positions[3 * bottom] = positions[3 * top]!
    positions[3 * bottom + 1] = positions[3 * top + 1]!

    const nextIndex = (index + 1) % perimeter.length
    const nextTop = perimeter[nextIndex]!
    const nextBottom = surfaceVertices + nextIndex
    // The sides and back reuse every rim edge, including the collinear vertices.
    triangles.push(
      top,
      bottom,
      nextTop,
      nextTop,
      bottom,
      nextBottom,
      backCenter,
      nextBottom,
      bottom
    )
  }
  positions[3 * backCenter] = width / 2
  positions[3 * backCenter + 1] = height / 2

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  geometry.setIndex(triangles)
  return exportStl(new Mesh(geometry))
}
