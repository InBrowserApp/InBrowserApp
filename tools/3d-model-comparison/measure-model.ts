import {
  Box3,
  InstancedMesh,
  Line,
  Matrix4,
  Mesh,
  Points,
  Vector3,
} from "three"

import type { Object3D } from "three"

export function measureModel(object: Object3D) {
  const bounds = new Box3()
  const vertex = new Vector3()
  const instanceMatrix = new Matrix4()
  const world = new Matrix4()
  let triangles = 0
  object.updateMatrixWorld(true)
  object.traverseVisible((node) => {
    if (
      !(node instanceof Mesh || node instanceof Line || node instanceof Points)
    )
      return
    const mesh = node instanceof Mesh ? node : undefined
    const instanced = node instanceof InstancedMesh ? node : undefined
    const { geometry } = node
    const position = geometry.getAttribute("position")
    if (!position) return
    const { index, drawRange } = geometry
    const start = drawRange.start
    let end = Math.min(start + drawRange.count, index?.count ?? position.count)
    const count = instanced?.count ?? 1
    if (mesh) {
      const complete = Math.floor(Math.max(0, end - start) / 3)
      end = start + complete * 3
      triangles += complete * count
    }
    for (let instance = 0; instance < count; instance++) {
      let transform = node.matrixWorld
      if (instanced) {
        instanced.getMatrixAt(instance, instanceMatrix)
        transform = world.multiplyMatrices(node.matrixWorld, instanceMatrix)
      }
      for (let item = start; item < end; item++) {
        const coordinate = index ? index.getX(item) : item
        if (mesh) mesh.getVertexPosition(coordinate, vertex)
        else vertex.fromBufferAttribute(position, coordinate)
        bounds.expandByPoint(vertex.applyMatrix4(transform))
      }
    }
  })
  return {
    center: bounds.getCenter(new Vector3()),
    size: bounds.getSize(new Vector3()),
    triangles,
  }
}
