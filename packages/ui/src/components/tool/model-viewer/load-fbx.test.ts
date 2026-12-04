import { expect, test } from "vitest"
import { exampleFile, loadModel } from "./load-model"

test("opens the FBX example with mesh bounds and a playable clip", async () => {
  const file = await exampleFile("fbx")
  const model = await loadModel([file], "fbx", new AbortController().signal)
  try {
    expect(model.name).toBe("rotating-pyramid.fbx")
    expect(model.size.toArray()).toEqual([2, expect.closeTo(1.6), 2])
    expect(model.animations).toEqual([
      expect.objectContaining({ name: "Turntable", duration: 2 }),
    ])
    expect(model.missingResources).toBe(false)
  } finally {
    model.dispose()
  }
})
