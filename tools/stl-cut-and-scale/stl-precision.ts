import { Vector3 } from "three"

// Binary STL stores float32 coordinates. Fall back to ASCII if the rounding
// would weld distinct points or damage a face, including a very thin cut far
// from the file origin.
export function canWriteBinary(positions: Float64Array) {
  const rounded = Float32Array.from(positions)
  const vertices = new Map<string, number>()
  for (let i = 0; i < rounded.length; i += 3) {
    const x = rounded[i]!
    const y = rounded[i + 1]!
    const z = rounded[i + 2]!
    if (!Number.isFinite(x + y + z)) return false
    const key = `${x}/${y}/${z}`
    const previous = vertices.get(key)
    if (previous === undefined) vertices.set(key, i)
    else if (
      positions[previous] !== positions[i] ||
      positions[previous + 1] !== positions[i + 1] ||
      positions[previous + 2] !== positions[i + 2]
    )
      return false
  }

  const a = new Vector3()
  const b = new Vector3()
  const c = new Vector3()
  const originalNormal = new Vector3()
  for (let i = 0; i < rounded.length; i += 9) {
    a.fromArray(positions, i)
    b.fromArray(positions, i + 3).sub(a)
    c.fromArray(positions, i + 6).sub(a)
    originalNormal.crossVectors(b, c)
    a.fromArray(rounded, i)
    b.fromArray(rounded, i + 3).sub(a)
    c.fromArray(rounded, i + 6).sub(a)
    if (b.cross(c).dot(originalNormal) <= 0) return false
  }
  return true
}
