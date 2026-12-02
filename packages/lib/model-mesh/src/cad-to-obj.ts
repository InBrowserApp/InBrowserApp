import type { ImportedMesh } from "./cad"

export function exportCadObj(input: ImportedMesh[]) {
  const parts = input.filter(({ index }) => index.array.length > 0)
  if (!parts.length) throw new Error("No STEP surfaces")

  const output = ["# Coordinates in millimeters\n"]
  let vertexOffset = 1
  let normalOffset = 1
  for (const [part, mesh] of parts.entries()) {
    // A trailing backslash starts an OBJ line continuation.
    const name =
      mesh.name
        ?.replace(/\s+/g, " ")
        .trim()
        .replace(/[\\ ]+$/, "") || `Part ${part + 1}`
    const positions = mesh.attributes.position.array
    const normals = mesh.attributes.normal?.array ?? []
    const indices = mesh.index.array
    const lines = [`o ${name}`]
    for (let i = 0; i < positions.length; i += 3) {
      lines.push(`v ${positions[i]} ${positions[i + 1]} ${positions[i + 2]}`)
    }
    for (let i = 0; i < normals.length; i += 3) {
      lines.push(`vn ${normals[i]} ${normals[i + 1]} ${normals[i + 2]}`)
    }
    const corner = (index: number) =>
      normals.length
        ? `${vertexOffset + index}//${normalOffset + index}`
        : String(vertexOffset + index)
    for (let i = 0; i < indices.length; i += 3) {
      lines.push(
        `f ${corner(indices[i]!)} ${corner(indices[i + 1]!)} ${corner(indices[i + 2]!)}`
      )
    }
    output.push(lines.join("\n"), "\n")
    vertexOffset += positions.length / 3
    normalOffset += normals.length / 3
  }
  return new Blob(output, { type: "model/obj" })
}
