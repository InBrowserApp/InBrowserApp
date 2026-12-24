import { afterEach, beforeEach, expect, test, vi } from "vitest"
import type { Request } from "./worker"

const { createZip } = vi.hoisted(() => ({ createZip: vi.fn() }))
vi.mock("@workspace/archive/write-zip", () => ({ createZip }))

const postMessage = vi.fn()
const file = new File(["[1,23]"], "orders.json", {
  type: "application/json",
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

test("packages the parts and reports record and file counts", async () => {
  const zip = new Blob(["data"], { type: "application/zip" })
  createZip.mockImplementation(async (_items, _level, _signal, progress) => {
    progress({ path: "orders-part-0001.json", percent: 50 })
    return zip
  })
  await split(1)
  const items = createZip.mock.calls[0]![0] as { path: string; file: File }[]
  expect(items.map(({ path }) => path)).toEqual([
    "orders-part-0001.json",
    "orders-part-0002.json",
  ])
  expect(postMessage).toHaveBeenCalledWith({
    kind: "ready",
    zip,
    filename: "orders-split.zip",
    rows: 2,
    count: 2,
    largest: 4,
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

test("does not create a ZIP if a record would exceed the limit", async () => {
  const data: Request = { file, limit: 3, mode: "bytes" }
  await self.onmessage?.(new MessageEvent("message", { data }))
  expect(createZip).not.toHaveBeenCalled()
  expect(postMessage).toHaveBeenCalledWith({
    kind: "tooLarge",
    row: 2,
    bytes: 4,
  })
})
test("rejects oversized files and invalid byte limits before reading", async () => {
  const data: Request = { file, limit: 0, mode: "bytes" }
  await self.onmessage?.(new MessageEvent("message", { data }))
  expect(postMessage).toHaveBeenCalledWith({ kind: "invalidSize" })
  data.file = new File([], "large.json")
  Object.defineProperty(data.file, "size", { value: 100 * 1024 * 1024 + 1 })
  data.limit = 10
  await self.onmessage?.(new MessageEvent("message", { data }))
  expect(postMessage).toHaveBeenCalledWith({ kind: "fileLimit" })
})
