import { afterEach, expect, it, vi } from "vitest"
const engine = vi.hoisted(() => ({ openEngine: vi.fn(), failure: vi.fn() }))
vi.mock("@tool/hwp-viewer/engine", () => engine)
afterEach(() => {
  self.onmessage = null
  vi.restoreAllMocks()
})
it("reads the whole Unicode string, frees the document and reports missing or unreadable text", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const free = vi.fn()
  const getTextFileUnicode = vi
    .fn()
    .mockReturnValueOnce(JSON.stringify("한글\r\n18.4"))
    .mockReturnValueOnce('"   "')
    .mockReturnValueOnce("malformed")
  engine.openEngine.mockResolvedValue({ getTextFileUnicode, free })
  engine.failure.mockReturnValueOnce("invalid").mockReturnValueOnce("pageError")
  await import("./worker")
  const run = () =>
    self.onmessage!({ data: new File(["test"], "test.hwp") } as MessageEvent)
  await run()
  expect(engine.openEngine).toHaveBeenCalledWith(expect.any(Uint8Array), "text")
  expect(post).toHaveBeenLastCalledWith({ text: "한글\r\n18.4" })
  await run()
  expect(post).toHaveBeenLastCalledWith({ error: "noText" })
  await run()
  expect(post).toHaveBeenLastCalledWith({ error: "invalid" })
  expect(free).toHaveBeenCalledTimes(3)
  engine.openEngine.mockRejectedValueOnce(new Error("pageError"))
  await run()
  expect(post).toHaveBeenLastCalledWith({ error: "invalid" })
})
