import { expect, test, vi } from "vitest"
test("returns field names and value offsets without sending the original values back", async () => {
  const target = {
    postMessage: vi.fn(),
    onmessage: undefined as undefined | ((e: { data: string }) => void),
  }
  vi.stubGlobal("self", target)
  try {
    await import("./worker")
    target.onmessage!({ data: '{"name":"example"}' })
    expect(target.postMessage).toHaveBeenCalledWith(
      {
        fields: [{ name: "name", suggested: false, count: 1 }],
        spans: new Uint32Array([0, 8, 17]),
      },
      { transfer: [expect.any(ArrayBuffer)] }
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
