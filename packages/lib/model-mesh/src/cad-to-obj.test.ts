import { expect, test } from "vitest"
import { OBJLoader } from "three/addons/loaders/OBJLoader.js"
import { exportCadObj } from "./cad-to-obj"
import type { Mesh } from "three"
import type { ImportedMesh } from "./cad"

function part(x: number, name?: string, withNormals?: boolean): ImportedMesh {
  return {
    name,
    attributes: {
      position: { array: [x, 20, 30, x + 60, 20, 30, x, 20, 70] },
      normal: withNormals
        ? { array: [0, -1, 0, 0, -1, 0, 0, -1, 0] }
        : undefined,
    },
    index: { array: [0, 1, 2] },
    brep_faces: [],
  }
}

test("keeps CAD coordinates, object names, and independent face offsets", async () => {
  const file = exportCadObj([
    part(1_000_000_000.25, "Mounting\nplate", true),
    part(130, "Support"),
    part(240, undefined, true),
  ])
  const obj = await file.text()
  expect(file.type).toBe("model/obj")
  expect(obj).toContain(
    "o Mounting plate\nv 1000000000.25 20 30\nv 1000000060.25 20 30"
  )
  expect(obj).toContain("o Support\nv 130 20 30")
  expect(obj).toContain("o Part 3\nv 240 20 30")
  expect(obj.match(/^f .+$/gm)).toEqual([
    "f 1//1 2//2 3//3",
    "f 4 5 6",
    "f 7//4 8//5 9//6",
  ])
  expect(obj.match(/^vn .+$/gm)).toHaveLength(6)
})

test("skips parts without faces and declines an empty model", async () => {
  const empty = { ...part(0, "Empty"), index: { array: [] } }
  expect(() => exportCadObj([empty])).toThrow("No STEP surfaces")
  const obj = await exportCadObj([empty, part(10)]).text()
  expect(obj.match(/^o .+$/gm)).toEqual(["o Part 1"])
  expect(obj).toContain("f 1 2 3")
})

test("keeps the first vertex when the source object name ends in backslashes", async () => {
  const obj = await exportCadObj([part(10, "Rack\\Corner\\ \\ ")]).text()
  const first = new OBJLoader().parse(obj).children[0] as Mesh
  expect(first.name).toBe("Rack\\Corner")
  expect(Array.from(first.geometry.getAttribute("position").array)).toEqual([
    10, 20, 30, 70, 20, 30, 10, 20, 70,
  ])
})
