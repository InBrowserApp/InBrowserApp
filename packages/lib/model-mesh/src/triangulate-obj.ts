import { Vector3 } from "three"
import { triangulatePolygon } from "./triangulate-polygon"

// OBJLoader uses a triangle fan, which can cover space outside a concave face.
export function triangulateObj(source: string, meshOnly: boolean) {
  const vertices: Vector3[] = []
  return source
    .replaceAll("\r\n", "\n")
    .replaceAll("\\\n", "")
    .split("\n")
    .map((line) => {
      const start = line.trimStart()
      if (meshOnly && /^[lp]\s/.test(start)) return ""
      if (!/^[fv]\s/.test(start)) return line
      const content = start.split("#", 1)[0]!.trimEnd()
      const [kind, ...values] = content.split(/\s+/)
      if (kind === "v") {
        const [x, y, z] = values
        vertices.push(new Vector3(Number(x), Number(y), Number(z)))
        return content
      }
      if (values.length < 4) return content
      const points = values.map((value) => {
        const index = Number(value.split("/", 1)[0])
        return vertices[index < 0 ? vertices.length + index : index - 1]
      })
      if (points.some((point) => !point)) return line
      return triangulateFace(points as Vector3[], values) || line
    })
    .join("\n")
}

function triangulateFace(points: Vector3[], references: string[]) {
  return triangulatePolygon(points)
    .map((triangle) => `f ${triangle.map((i) => references[i]).join(" ")}`)
    .join("\n")
}
