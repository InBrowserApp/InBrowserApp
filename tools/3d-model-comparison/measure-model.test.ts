import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
} from "three"
import { describe, expect, it } from "vitest"
import { measureModel } from "./measure-model"

function triangle() {
  const geometry = new BufferGeometry()
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 20, 0], 3)
  )
  geometry.setIndex([0, 1, 2])
  return geometry
}

describe("drawn model measurements", () => {
  it("ignores unreferenced positions and respects the index draw range", () => {
    const geometry = triangle()
    geometry.setIndex([0, 1, 2, 0, 1, 3])
    geometry.setDrawRange(0, 3)
    const value = measureModel(new Mesh(geometry))
    expect(value.size.toArray()).toEqual([1, 1, 0])
    expect(value.center.toArray()).toEqual([0.5, 0.5, 0])
    expect(value.triangles).toBe(1)
  })

  it("uses each instance's rendered vertices inside the scene transform", () => {
    const mesh = new InstancedMesh(triangle(), new MeshBasicMaterial(), 2)
    mesh.setMatrixAt(0, new Matrix4().makeRotationZ(Math.PI / 4))
    mesh.setMatrixAt(1, new Matrix4().makeTranslation(3, 0, 0))
    const scene = new Group()
    scene.position.set(0, 2, 0)
    scene.add(mesh)
    const value = measureModel(scene)
    expect(value.size.x).toBeCloseTo(4 + Math.SQRT1_2)
    expect(value.size.y).toBeCloseTo(1)
    expect(value.center.y).toBeCloseTo(2.5)
    expect(value.triangles).toBe(2)
  })
})
