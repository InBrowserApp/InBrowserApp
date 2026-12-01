import { Matrix4 } from "three"

export function coordinate(value: string | null, scale = 1) {
  const number = Number(value) * scale
  if (!value?.trim() || !Number.isFinite(number))
    throw new Error("Invalid 3MF coordinate")
  return number
}

export function placementMatrix(transform: string | null, scale: number) {
  const matrix = new Matrix4()
  if (!transform) return matrix
  const values = transform.trim().split(/\s+/)
  if (values.length !== 12) throw new Error("Invalid 3MF transform")
  const [a, b, c, d, e, f, g, h, i, x, y, z] = values.map((value) =>
    coordinate(value)
  ) as [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ]
  return matrix.set(
    a,
    d,
    g,
    x * scale,
    b,
    e,
    h,
    y * scale,
    c,
    f,
    i,
    z * scale,
    0,
    0,
    0,
    1
  )
}

export function writeMatrix(matrix: Matrix4) {
  return matrix.elements.filter((_, index) => index % 4 !== 3).join(" ")
}
