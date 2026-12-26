import { expect, it, vi } from "vitest"
import { convert } from "./convert"

vi.mock("./convert", () => ({ convert: vi.fn() }))

it("replies with the document or reports packing failure without losing the draft", async () => {
  const previous = self.onmessage
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  try {
    await import("./worker")
    const message = new MessageEvent("message", {
      data: { text: "abc", mono: false, letter: false },
    })
    const file = new Blob(["result"])
    vi.mocked(convert)
      .mockResolvedValueOnce(file)
      .mockRejectedValueOnce(Error())
    await self.onmessage!(message)
    expect(post).toHaveBeenLastCalledWith(file)
    await self.onmessage!(message)
    expect(post).toHaveBeenLastCalledWith(null)
  } finally {
    self.onmessage = previous
    post.mockRestore()
  }
})
