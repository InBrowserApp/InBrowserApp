import { expect, test, vi } from "vitest"
import { convert, type Request } from "./convert"
vi.mock("./convert", () => ({ convert: vi.fn() }))
test("relays progress and reports open and conversion failures separately", async () => {
  const scope = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | undefined
      | ((evt: { data: Request }) => Promise<void>),
  }
  vi.stubGlobal("self", scope)
  try {
    await import("./worker")
    const file = new File([], "example.gif")
    const settings = { plays: 1, background: "#ffffff" }
    vi.mocked(convert)
      .mockImplementationOnce(async (_, progress) => {
        progress(30)
        return {
          kind: "done",
          duration: 0.4,
          width: 12,
          height: 20,
          video: new Blob(),
        }
      })
      .mockRejectedValue(new Error())
    await scope.onmessage!({ data: { file, settings } })
    await scope.onmessage!({ data: { file } })
    await scope.onmessage!({ data: { file, settings } })
    expect(scope.postMessage.mock.calls.map(([data]) => data)).toEqual([
      { kind: "progress", value: 30 },
      expect.objectContaining({ kind: "done" }),
      { kind: "error", message: "invalid" },
      { kind: "error", message: "failed" },
    ])
  } finally {
    vi.unstubAllGlobals()
  }
})
