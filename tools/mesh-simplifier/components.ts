export function componentRoots(faces: Uint32Array, vertexCount: number) {
  const roots = Uint32Array.from({ length: vertexCount }, (_, index) => index)
  function root(vertex: number) {
    while (roots[vertex] !== vertex) {
      roots[vertex] = roots[roots[vertex]!]!
      vertex = roots[vertex]!
    }
    return vertex
  }
  for (let i = 0; i < faces.length; i += 3) {
    const a = root(faces[i]!)
    roots[root(faces[i + 1]!)] = a
    roots[root(faces[i + 2]!)] = a
  }
  for (let vertex = 0; vertex < roots.length; vertex++)
    roots[vertex] = root(vertex)
  return roots
}

export function restoreMissingComponents(
  roots: Uint32Array,
  original: Uint32Array,
  simplified: Uint32Array<ArrayBuffer>
): Uint32Array<ArrayBuffer> {
  const present = new Set<number>()
  for (let i = 0; i < simplified.length; i += 3) {
    present.add(roots[simplified[i]!]!)
  }
  let missing = 0
  for (let i = 0; i < original.length; i += 3) {
    if (!present.has(roots[original[i]!]!)) missing += 3
  }
  if (!missing) return simplified

  // Small disconnected pieces can vanish without changing an open edge.
  const combined = new Uint32Array(simplified.length + missing)
  combined.set(simplified)
  let destination = simplified.length
  for (let i = 0; i < original.length; i += 3) {
    if (present.has(roots[original[i]!]!)) continue
    combined[destination++] = original[i]!
    combined[destination++] = original[i + 1]!
    combined[destination++] = original[i + 2]!
  }
  return combined
}
