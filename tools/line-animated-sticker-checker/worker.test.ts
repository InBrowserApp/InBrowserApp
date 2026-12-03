import { afterEach, expect, it, vi } from "vitest"

const { inspectSticker } = vi.hoisted(() => ({ inspectSticker: vi.fn() }))
vi.mock("./core/inspection", () => ({ inspectSticker }))

afterEach(() => {
  vi.unstubAllGlobals()
})

it("returns a report for the selected file and reports unreadable input", async () => {
  const scope = {
    onmessage: undefined as
      | ((event: { data: File }) => Promise<void>)
      | undefined,
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", scope)
  await import("./worker")

  const report = { poster: new Blob(), width: 320, height: 270, count: 10 }
  const file = new File(["source"], "sticker.png")
  inspectSticker
    .mockResolvedValueOnce(report)
    .mockRejectedValueOnce(new Error("invalid"))
  await scope.onmessage!({ data: file })
  expect(inspectSticker).toHaveBeenCalledWith(await file.arrayBuffer())
  expect(scope.postMessage).toHaveBeenCalledWith(report)

  await scope.onmessage!({ data: new File(["not an APNG"], "still.png") })
  expect(scope.postMessage).toHaveBeenLastCalledWith(null)
})
