import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
} from "three"
import { disposeModel } from "@workspace/model-mesh/dispose"
import type { Model } from "./types"

export function buildScene(model: Model) {
  const object = new Group()
  const geometries = new Map<number, BufferGeometry>()
  const materials = new Map<string, MeshStandardMaterial>()
  const elements = new Map<
    number,
    { mesh: Mesh; material: MeshStandardMaterial }[]
  >()
  for (const [id, { vertices, indices }] of model.geometries) {
    const geometry = new BufferGeometry()
    const attributes = new InterleavedBuffer(vertices, 6)
    geometry.setAttribute(
      "position",
      new InterleavedBufferAttribute(attributes, 3, 0)
    )
    geometry.setAttribute(
      "normal",
      new InterleavedBufferAttribute(attributes, 3, 3)
    )
    geometry.setIndex(new BufferAttribute(indices, 1))
    geometries.set(id, geometry)
  }
  for (const { geometryId, elementId, color, transform } of model.placements) {
    const key = color.join(",")
    let material = materials.get(key)
    if (!material) {
      const [red, green, blue, opacity] = color
      material = new MeshStandardMaterial({
        color: new Color().setRGB(red, green, blue, SRGBColorSpace),
        roughness: 0.8,
        opacity,
        transparent: opacity < 1,
        depthWrite: opacity === 1,
        side: DoubleSide,
      })
      materials.set(key, material)
    }
    const mesh = new Mesh(geometries.get(geometryId)!, material)
    mesh.matrix.fromArray(transform)
    mesh.matrixAutoUpdate = false
    mesh.matrixWorldNeedsUpdate = true
    mesh.userData.elementId = elementId
    object.add(mesh)
    const part = { mesh, material }
    const siblings = elements.get(elementId)
    if (siblings) siblings.push(part)
    else elements.set(elementId, [part])
  }

  const bounds = new Box3().setFromObject(object)
  const highlight = new MeshStandardMaterial({
    color: 0x2a73cf,
    side: DoubleSide,
  })
  let selected: number | undefined
  function select(id?: number) {
    if (selected !== undefined) {
      for (const { mesh, material } of elements.get(selected)!)
        mesh.material = material
    }
    selected = id
    if (id !== undefined) {
      for (const { mesh } of elements.get(id)!) mesh.material = highlight
    }
  }
  return {
    object,
    center: bounds.getCenter(new Vector3()),
    size: bounds.getSize(new Vector3()),
    zUp: false,
    select,
    dispose() {
      select()
      disposeModel(object)
      highlight.dispose()
    },
  }
}
