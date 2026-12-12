import { expect, test, vi } from "vitest"
test("runs repair in the worker", async () => {
  const scope = {
    postMessage: vi.fn(),
    onmessage: undefined as undefined | ((event: { data: string }) => void),
  }
  vi.stubGlobal("self", scope)
  try {
    await import("./worker")
    scope.onmessage!({ data: "[1,]" })
    expect(scope.postMessage).toHaveBeenCalledWith(
      expect.objectContaining({ text: "[1]" })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
