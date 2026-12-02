import { BufferGeometry, Float32BufferAttribute, Group, Mesh } from "three"
import { readMeshFile } from "./mesh-file"
import { exportStl } from "./stl-export"
import type { ThreeMfUnit } from "./three-mf-package"

export type { ThreeMfUnit } from "./three-mf-package"
import type { MeshFormat } from "./mesh-file"

function writeObj(mesh: Mesh) {
  const positions = mesh.geometry.getAttribute("position")
  const vertices = new Map<string, number>()
  const faces: string[] = []
  for (let i = 0; i < positions.count; i += 3) {
    const face = []
    for (let vertex = i; vertex < i + 3; vertex++) {
      const line = `v ${positions.getX(vertex)} ${positions.getY(vertex)} ${positions.getZ(vertex)}`
      let index = vertices.get(line)
      if (index === undefined) {
        index = vertices.size + 1
        vertices.set(line, index)
      }
      face.push(index)
    }
    faces.push(`f ${face.join(" ")}`)
  }
  return new Blob(
    [[...vertices.keys()].join("\n"), "\ns off\n", faces.join("\n"), "\n"],
    { type: "model/obj" }
  )
}

export type MeshConversionInput = MeshFormat | "step" | "3mf"
export type MeshConversionOptions =
  | { target?: "3mf"; unit?: ThreeMfUnit }
  | { target: "glb" | "obj" }

async function convertStep(
  file: File,
  target?: MeshConversionOptions["target"]
) {
  const { readStep } = await import("./cad")
  const meshes = await readStep(await file.arrayBuffer())
  if (!meshes) throw new Error("No STEP surfaces")
  if (target === "obj") {
    const { exportCadObj } = await import("./cad-to-obj")
    return exportCadObj(meshes)
  }
  if (target === "glb") {
    const { exportCadGlb } = await import("./cad-to-glb")
    return exportCadGlb(meshes)
  }

  const assembly = new Group()
  for (const { attributes, index } of meshes) {
    if (!index.array.length) continue
    const geometry = new BufferGeometry()
    geometry.setAttribute(
      "position",
      new Float32BufferAttribute(attributes.position.array, 3)
    )
    geometry.setIndex(index.array)
    assembly.add(new Mesh(geometry))
  }
  if (!assembly.children.length) throw new Error("No STEP surfaces")
  return exportStl(assembly)
}

export async function convertMesh(
  file: File,
  format: MeshConversionInput,
  options?: MeshConversionOptions
) {
  if (format === "step") return convertStep(file, options?.target)
  if (format === "3mf") {
    const { read3mfGeometry } = await import("./three-mf-geometry")
    return exportStl(read3mfGeometry(await file.arrayBuffer()))
  }
  const model = await readMeshFile(file, format)
  if (format === "obj") return exportStl(model)
  const mesh = model as Mesh
  if (options?.target === "3mf") {
    const [{ export3mf }, { analyzeMesh }] = await Promise.all([
      import("./three-mf-export"),
      import("./inspect"),
    ])
    const { volume } = analyzeMesh(mesh, { requirePositiveShellVolume: true })
    return export3mf(
      mesh.geometry.getAttribute("position"),
      options.unit ?? "millimeter",
      volume !== null && volume > 0 ? "model" : "surface"
    )
  }
  return writeObj(mesh)
}
