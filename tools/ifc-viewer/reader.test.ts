// @vitest-environment node
import { readFile } from "node:fs/promises"
import { expect, test } from "vitest"
import { IfcAPI, LogLevel } from "web-ifc"
import { readElement, readModel } from "./reader"
import { buildScene } from "./scene"
import { Mesh } from "three"

test("reads an IFC4 model and its named elements, property sets and quantities", async () => {
  const api = new IfcAPI()
  await api.Init()
  api.SetLogLevel(LogLevel.LOG_LEVEL_OFF)
  const bytes = await readFile(new URL("./garden-studio.ifc", import.meta.url))
  const handle = api.OpenModel(bytes, { COORDINATE_TO_ORIGIN: true })
  try {
    const model = readModel(api, handle)
    expect(model.schema).toBe("IFC4")
    expect(model.placements).toHaveLength(10)
    const elements = await Promise.all(
      model.placements.map(({ elementId }) =>
        readElement(api, handle, elementId)
      )
    )
    expect(elements.find(({ name }) => name === "West wall")).toMatchObject({
      type: "IfcWall",
      globalId: expect.stringMatching(/^[\w$]{22}$/),
      sets: [
        {
          name: "Pset_WallCommon",
          values: [
            { name: "IsExternal", value: "true" },
            { name: "LoadBearing", value: "false" },
          ],
        },
      ],
    })
    expect(
      elements.find(({ name }) => name === "Foundation slab")
    ).toMatchObject({
      type: "IfcSlab",
      sets: [
        {
          name: "Qto_SlabBaseQuantities",
          values: [{ name: "Width", value: "0.24" }],
        },
      ],
    })
    const scene = buildScene(model)
    try {
      expect(scene.size.x).toBeCloseTo(8.6)
      expect(scene.size.y).toBeCloseTo(3.06)
      expect(scene.size.z).toBeCloseTo(6.4)
      const first = scene.object.children[0] as Mesh
      const second = scene.object.children[1] as Mesh
      const material = first.material
      const other = second.material
      scene.select(model.placements[0]!.elementId)
      expect(first.material).not.toBe(material)
      expect(second.material).toBe(other)
      scene.select(model.placements[1]!.elementId)
      expect(first.material).toBe(material)
      expect(second.material).not.toBe(other)
    } finally {
      scene.dispose()
    }
  } finally {
    api.CloseModel(handle)
  }
})
