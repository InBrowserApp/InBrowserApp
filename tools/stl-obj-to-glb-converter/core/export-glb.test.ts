import {
  Box3,
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshPhongMaterial,
  MeshStandardMaterial,
  Texture,
  Vector3,
} from "three"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { expect, test } from "vitest"
import { exportGlb } from "./export-glb"

function triangle() {
  const geometry = new BufferGeometry()
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute([10, 20, 0, 60, 20, 0, 10, 20, 40], 3)
  )
  geometry.computeVertexNormals()
  return geometry
}

test("exports an STL-size mesh in meters with glTF Y up", async () => {
  const model = new Mesh(triangle(), new MeshStandardMaterial())
  const file = await exportGlb(model, 0.001, "z")
  expect(file.type).toBe("model/gltf-binary")
  const { scene } = await new GLTFLoader().parseAsync(
    await file.arrayBuffer(),
    ""
  )
  const bounds = new Box3().setFromObject(scene)
  expect(bounds.min.x).toBeCloseTo(0.01)
  expect(bounds.min.z).toBeCloseTo(-0.02)
  expect(bounds.getSize(new Vector3()).x).toBeCloseTo(0.05)
  expect(bounds.max.y).toBeCloseTo(0.04)
  expect(model.scale.x).toBe(1)
})

test("retains OBJ groups, material names and colors without mutating the model", async () => {
  const model = new Group()
  const color = new MeshPhongMaterial({
    name: "Coral",
    color: 0xd84840,
    opacity: 0.65,
    transparent: true,
    side: DoubleSide,
  })
  const geometry = triangle()
  geometry.addGroup(0, 3, 0)
  geometry.setAttribute("uv", new Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2))
  const first = new Mesh(geometry, [color])
  first.name = "Side"
  const second = new Mesh(triangle(), color)
  second.name = "Cap"
  const withoutUv = new Mesh(
    triangle(),
    new MeshPhongMaterial({ color: 0x446688, map: new Texture() })
  )
  withoutUv.name = "WithoutUV"
  model.add(first, second, withoutUv)
  const file = await exportGlb(model, 1, "y")
  const { scene } = await new GLTFLoader().parseAsync(
    await file.arrayBuffer(),
    ""
  )
  const material = (scene.getObjectByName("Side") as Mesh)
    .material as MeshStandardMaterial
  expect(material.name).toBe("Coral")
  expect(material.color.getHex()).toBe(0xd84840)
  expect(material.opacity).toBeCloseTo(0.65)
  expect(material.transparent).toBe(true)
  expect(material.side).toBe(DoubleSide)
  expect(scene.getObjectByName("Cap")).toBeDefined()
  expect(
    (
      (scene.getObjectByName("WithoutUV") as Mesh)
        .material as MeshStandardMaterial
    ).map
  ).toBeNull()
  expect(new Box3().setFromObject(scene).min.y).toBeCloseTo(20)
  expect(first.material[0]).toBe(color)
})
