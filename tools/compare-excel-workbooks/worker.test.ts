import { afterEach, expect, test, vi } from "vitest"
import { readBook } from "./read"
import { budget } from "./example"
import messages from "./messages/en.json"
import type { Inputs, Reply, Request } from "./worker"

vi.mock("./read", () => ({ readBook: vi.fn() }))
const file = new File(["data"], "file.xlsx")
async function run(files: Inputs) {
  const postMessage = vi.fn<(data: Reply) => void>()
  const worker = {
    postMessage,
    onmessage: undefined as
      | undefined
      | ((event: { data: Request }) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  vi.resetModules()
  await import("./worker")
  await worker.onmessage!({ data: { ...files, messages } })
  return postMessage.mock.calls[0]![0]
}
afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

test("creates the full CSV and sample in the worker", async () => {
  const reply = await run({ original: "example", updated: "example" })
  if (typeof reply !== "object") throw new Error(reply)
  expect(reply.differences).toHaveLength(6)
  expect(await reply.csv.text()).toContain("Forecast,,Sheet added")
})
test("identifies unreadable workbooks", async () => {
  vi.mocked(readBook).mockRejectedValueOnce(new Error())
  expect(await run({ original: file, updated: file })).toBe("original")
  vi.mocked(readBook)
    .mockResolvedValueOnce(budget(false))
    .mockRejectedValueOnce(new Error())
  expect(await run({ original: file, updated: file })).toBe("updated")
})
test("reports processing errors separately from file read errors", async () => {
  vi.mocked(readBook)
    .mockResolvedValueOnce(budget(false))
    .mockResolvedValueOnce(
      new Map([["Plan", new Map([["bad", { value: "5" }]])]])
    )
  expect(await run({ original: file, updated: file })).toBe("failed")
})
