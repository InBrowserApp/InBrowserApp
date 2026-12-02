import type { Plane, Vector3 } from "three"

export const axes = ["x", "y", "z"] as const
export type Axis = (typeof axes)[number]

export function initialAxis(size: Vector3, zUp: boolean): Axis {
  const up = zUp ? "z" : "y"
  return size[up] ? up : (axes.find((axis) => size[axis] > 0) ?? up)
}

export function moveSection(
  plane: Plane,
  size: Vector3,
  axis: Axis,
  percent: number,
  flipped: boolean
) {
  const distance = (percent / 100 - 0.5) * size[axis]
  const normal = flipped ? 1 : -1
  plane.normal.set(0, 0, 0)
  plane.normal[axis] = normal
  plane.constant = -normal * distance
}
