import { Group, LoadingManager } from "three"
import { expect, test, vi } from "vitest"
import { loadUsdz } from "./usdz"

const parse = vi.hoisted(() => vi.fn())

vi.mock("three/addons/loaders/USDLoader.js", () => ({
  USDLoader: class {
    constructor(readonly manager: LoadingManager) {}

    parse(data: ArrayBuffer, _path: string, onLoad: (group: Group) => void) {
      parse(data, this.manager, onLoad)
    }
  },
}))

test("keeps texture requests local and reports missing textures after the model is ready", async () => {
  const file = new File(["model"], "model.usdz")
  const model = new Group()
  const child = new Group()
  model.position.set(1, 2, 3)
  model.add(child)
  parse.mockImplementationOnce(
    (
      data: ArrayBuffer,
      manager: LoadingManager,
      onLoad: (group: Group) => void
    ) => {
      expect(new TextDecoder().decode(data)).toBe("model")
      expect(manager.resolveURL("blob:https://example.test/texture")).toBe(
        "blob:https://example.test/texture"
      )
      expect(manager.resolveURL("https://example.test/remote.png")).toBe(
        "data:,"
      )
      queueMicrotask(() => {
        manager.itemError("data:,")
        onLoad(model)
      })
    }
  )

  await expect(loadUsdz(file)).resolves.toEqual({
    object: model,
    missingResources: true,
  })
  expect(child.matrixWorld.elements.slice(12, 15)).toEqual([1, 2, 3])
})
