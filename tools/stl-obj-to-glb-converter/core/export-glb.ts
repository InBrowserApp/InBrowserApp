import { Group, MeshPhongMaterial, MeshStandardMaterial } from "three"
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js"
import type { Material, Mesh, Object3D } from "three"

export async function exportGlb(
  object: Object3D,
  metersPerUnit: number,
  up: "y" | "z"
) {
  const assembly = new Group()
  assembly.scale.setScalar(metersPerUnit)
  if (up === "z") assembly.rotation.x = -Math.PI / 2

  const materials = new Map<string, MeshStandardMaterial>()
  function convertMaterial(material: Material, hasUv: boolean) {
    if (!(material instanceof MeshPhongMaterial)) return material
    const map = hasUv ? material.map : null
    const key = `${material.uuid}:${Boolean(map)}`
    const cached = materials.get(key)
    if (cached) return cached
    const standard = new MeshStandardMaterial({
      name: material.name,
      color: material.color,
      map,
      vertexColors: material.vertexColors,
      opacity: material.opacity,
      transparent: material.transparent,
      side: material.side,
      roughness: 0.8,
    })
    materials.set(key, standard)
    return standard
  }

  const model = object.clone(true)
  model.traverse((node) => {
    const mesh = node as Mesh
    if (!mesh.isMesh) return
    const hasUv = mesh.geometry.hasAttribute("uv")
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map((material) => convertMaterial(material, hasUv))
      : convertMaterial(mesh.material, hasUv)
  })
  assembly.add(model)

  try {
    const data = await new GLTFExporter().parseAsync(assembly, { binary: true })
    return new Blob([data as ArrayBuffer], { type: "model/gltf-binary" })
  } finally {
    for (const material of materials.values()) material.dispose()
  }
}
