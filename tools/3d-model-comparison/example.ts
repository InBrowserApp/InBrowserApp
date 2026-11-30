import { ExtrudeGeometry, Mesh, MeshBasicMaterial, Path, Shape } from "three"
import { STLExporter } from "three/addons/exporters/STLExporter.js"

function plate(width: number, holePositions: number[], name: string) {
  const outline = new Shape()
  outline.moveTo(4, 0)
  outline.lineTo(width - 4, 0)
  outline.lineTo(width, 4)
  outline.lineTo(width, 28)
  outline.lineTo(width - 4, 32)
  outline.lineTo(4, 32)
  outline.lineTo(0, 28)
  outline.lineTo(0, 4)
  outline.closePath()
  for (const x of holePositions) {
    const hole = new Path()
    hole.absarc(x, 16, 4.5, 0, 2 * Math.PI, true)
    outline.holes.push(hole)
  }

  const geometry = new ExtrudeGeometry(outline, {
    depth: 5,
    bevelEnabled: false,
  })
  const material = new MeshBasicMaterial()
  const output = new STLExporter().parse(new Mesh(geometry, material), {
    binary: true,
  })
  geometry.dispose()
  material.dispose()
  return new File(
    [new Uint8Array(output.buffer, output.byteOffset, output.byteLength)],
    name
  )
}

export function comparisonExamples() {
  return [
    plate(54, [12, 42], "mounting-plate-original.stl"),
    plate(64, [12, 32, 52], "mounting-plate-revised.stl"),
  ] as const
}
