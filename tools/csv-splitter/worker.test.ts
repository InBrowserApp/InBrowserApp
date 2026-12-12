import { afterEach, beforeEach, expect, test, vi } from "vitest"
import type { Request } from "./worker"

const { createZip } = vi.hoisted(() => ({ createZip: vi.fn() }))
vi.mock("@workspace/archive/write-zip", () => ({ createZip }))

const postMessage = vi.fn()
const file = new File(["id,note\n1,hello\n2,world"], "orders.csv", {
  type: "text/csv",
})

beforeEach(async () => {
  vi.resetModules()
  vi.stubGlobal("self", { postMessage })
  await import("./worker")
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

async function split(limit: number) {
  const event = new MessageEvent<Request>("message", {
    data: { file, mode: "rows", limit },
  })
  await self.onmessage?.(event)
}

test("packages the parts and reports row and file counts", async () => {
  const zip = new Blob(["data"], { type: "application/zip" })
  createZip.mockResolvedValue(zip)
  await split(1)
  const items = createZip.mock.calls[0]![0] as { path: string; file: File }[]
  expect(items.map(({ path }) => path)).toEqual([
    "orders-part-1.csv",
    "orders-part-2.csv",
  ])
  expect(postMessage).toHaveBeenCalledWith({
    kind: "ready",
    zip,
    filename: "orders-split.zip",
    rows: 2,
    count: 2,
    largest: 15,
  })
})

test("reports an input error without starting ZIP creation", async () => {
  await split(0)
  expect(createZip).not.toHaveBeenCalled()
  expect(postMessage).toHaveBeenCalledWith({ kind: "invalidLimit" })
})

test("reports ZIP creation failure without returning a partial archive", async () => {
  createZip.mockRejectedValue(new Error("ZIP failure"))
  await split(1)
  expect(postMessage).toHaveBeenCalledWith({ kind: "failed" })
})

test("does not create a ZIP if a data row with the header would exceed the limit", async () => {
  const data: Request = { file, limit: 14, mode: "bytes" }
  await self.onmessage?.(new MessageEvent("message", { data }))
  expect(createZip).not.toHaveBeenCalled()
  expect(postMessage).toHaveBeenCalledWith({
    kind: "tooLarge",
    row: 1,
    bytes: 15,
  })
})
