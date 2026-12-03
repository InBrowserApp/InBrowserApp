import { afterEach, expect, test, vi } from "vitest"

const mocks = vi.hoisted(() => ({
  initializeImageMagick: vi.fn().mockResolvedValue(undefined),
  ConfigurationFiles: { default: { policy: { data: "" } } },
  inspectTiff: vi.fn(),
  mergeTiffs: vi.fn(),
  exportPages: vi.fn(),
}))
vi.mock("@imagemagick/magick-wasm", () => mocks)
vi.mock("@imagemagick/magick-wasm/magick.wasm?url", () => ({
  default: "/_assets/magick.wasm",
}))
vi.mock("./core/tiff", () => mocks)

import "./worker"
import type { Request } from "./worker"

const send = vi.spyOn(self, "postMessage").mockImplementation(() => {})
const file = new File(["scan"], "scan.tif")

async function request(data: Request) {
  await self.onmessage!(new MessageEvent("message", { data }))
}

afterEach(() => vi.clearAllMocks())

test("lists page counts for readable TIFFs and marks unsupported files", async () => {
  mocks.inspectTiff.mockReturnValueOnce(2).mockImplementationOnce(() => {
    throw new Error("unsupported")
  })
  await request({ kind: "inspect", files: [file, file] })
  expect(send).toHaveBeenCalledWith([2, 0])
})

test("reports generated TIFF or ZIP and catches codec failures", async () => {
  const merged = new Blob(["merged"])
  mocks.mergeTiffs.mockResolvedValueOnce(merged)
  await request({ kind: "merge", files: [file, file] })
  expect(send).toHaveBeenLastCalledWith(merged)

  const extracted = new Blob(["extracted"])
  mocks.exportPages
    .mockResolvedValueOnce(extracted)
    .mockRejectedValueOnce(new Error("invalid"))
  await request({ kind: "extract", file, pages: [0], separate: false })
  expect(send).toHaveBeenLastCalledWith(extracted)
  await request({ kind: "extract", file, pages: [0], separate: true })
  expect(send).toHaveBeenLastCalledWith(null)
})
