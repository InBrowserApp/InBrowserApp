import { afterEach, expect, test, vi } from "vitest"
import { convertEmail } from "./convert"
import type { Reply } from "./worker"

vi.mock("./convert", () => ({ convertEmail: vi.fn() }))

afterEach(() => {
  vi.unstubAllGlobals()
})

test("reports usable EML and maps supported errors to localized result codes", async () => {
  const postMessage = vi.fn<(reply: Reply) => void>()
  const worker = {
    postMessage,
    onmessage: async (_event: { data: File }) => {},
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  const data = new File([], "outlook.msg")
  const eml = new Blob()
  vi.mocked(convertEmail).mockResolvedValueOnce(eml)
  await worker.onmessage({ data })
  expect(postMessage).toHaveBeenLastCalledWith({ kind: "ready", eml })

  for (const [code, kind] of [
    ["invalid", "invalid"],
    ["incomplete", "incomplete"],
    ["unsupported", "unsupported"],
    ["protected", "unsupported"],
    ["unknown", "failed"],
  ]) {
    vi.mocked(convertEmail).mockRejectedValueOnce(new Error(code))
    await worker.onmessage({ data })
    expect(postMessage).toHaveBeenLastCalledWith({ kind })
  }
})
