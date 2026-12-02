import type { Shape } from "./core/model"
import { dependencyShapes, nextShapeId } from "./sampled-paths"

export type CustomTool = {
  name: string
  shapes: Shape[]
  inputs: number[]
  outputs: number[]
}

export function captureTool(
  shapes: Shape[],
  outputs: number[],
  name: string
): CustomTool | undefined {
  const steps = dependencyShapes(shapes, outputs)
  const inputs = steps
    .filter((shape) => shape.kind === "point")
    .map((shape) => shape.id)
  if (!inputs.length || steps.every((shape) => shape.kind === "point")) return
  return { name, shapes: steps, inputs, outputs }
}

export function applyCustomTool(
  shapes: Shape[],
  tool: CustomTool,
  inputs: number[]
) {
  const mapping = new Map(tool.inputs.map((id, index) => [id, inputs[index]!]))
  let id = nextShapeId(shapes)
  const added = tool.shapes.flatMap((shape) => {
    if (mapping.has(shape.id)) return []
    const output = id++
    mapping.set(shape.id, output)
    return [
      {
        ...shape,
        id: output,
        refs: shape.refs.map((ref) => mapping.get(ref)!),
      },
    ]
  })
  return {
    shapes: [...shapes, ...added],
    selected: mapping.get(tool.outputs.at(-1)!),
  }
}
