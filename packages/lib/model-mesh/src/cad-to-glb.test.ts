import { Vector3 } from "three"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { expect, test } from "vitest"
import { exportCadGlb } from "./cad-to-glb"
import type { Mesh, MeshStandardMaterial } from "three"
import type { ImportedMesh } from "./cad"

function triangle(name: string, x: number, y: number, z: number): ImportedMesh {
  return {
    name,
    attributes: {
      position: { array: [x, y, z, x + 30, y, z, x, y, z + 60] },
    },
    index: { array: [0, 1, 2] },
    brep_faces: [],
  }
}

test("writes named colored meshes in meters and preserves assembly placement", async () => {
  const file = await exportCadGlb([
    {
      ...triangle("Bracket", 10, 20, 30),
      color: [0, 0, 1],
      brep_faces: [{ first: 0, last: 0, color: [1, 0, 0] }],
    },
    {
      ...triangle("Cover", 130, 70, 10),
      color: [0, 1, 0],
    },
  ])
  expect(file.type).toBe("model/gltf-binary")
  const glb = await new GLTFLoader().parseAsync(await file.arrayBuffer(), "")
  glb.scene.updateMatrixWorld(true)
  const bracket = glb.scene.getObjectByName("Bracket") as Mesh
  const cover = glb.scene.getObjectByName("Cover") as Mesh
  const worldVertex = (part: Mesh, index: number) =>
    new Vector3()
      .fromBufferAttribute(part.geometry.getAttribute("position"), index)
      .applyMatrix4(part.matrixWorld)

  const first = worldVertex(bracket, 0)
  expect(first.x).toBeCloseTo(0.01, 6)
  expect(first.y).toBeCloseTo(0.03, 6)
  expect(first.z).toBeCloseTo(-0.02, 6)
  expect(worldVertex(bracket, 2).sub(first).y).toBeCloseTo(0.06, 6)

  const second = worldVertex(cover, 0)
  expect(second.x).toBeCloseTo(0.13, 6)
  expect(second.y).toBeCloseTo(0.01, 6)
  expect(second.z).toBeCloseTo(-0.07, 6)
  expect(bracket.geometry.getAttribute("color").getX(0)).toBe(1)
  expect((cover.material as MeshStandardMaterial).color.g).toBe(1)
})

test("rejects a STEP import without triangulated surfaces", async () => {
  await expect(exportCadGlb([])).rejects.toThrow("No STEP surfaces")
})
