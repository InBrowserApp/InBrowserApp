import { Color, Group, Matrix4, Vector3 } from "three"
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js"
import { prepareCadModel } from "./cad-data"
import { makeCadMesh } from "./cad-scene"
import type { ImportedMesh } from "./cad"

const metersPerMillimeter = 0.001

export async function exportCadGlb(meshes: ImportedMesh[]) {
  const model = prepareCadModel(meshes)
  if (!model) throw new Error("No STEP surfaces")

  const assembly = new Group()
  const baseColor = new Color(0x659ce8)
  const toGltf = new Matrix4()
    .makeRotationX(-Math.PI / 2)
    .scale(new Vector3().setScalar(metersPerMillimeter))
  for (const part of model.meshes) {
    const mesh = makeCadMesh(part, baseColor)
    mesh.name = part.name ?? ""
    mesh.geometry.applyMatrix4(toGltf)
    assembly.add(mesh)
  }

  // Restore the CAD origin after centering the vertex data for precision.
  assembly.position.fromArray(model.center).applyMatrix4(toGltf)

  const output = await new GLTFExporter().parseAsync(assembly, { binary: true })
  return new Blob([output as ArrayBuffer], { type: "model/gltf-binary" })
}
