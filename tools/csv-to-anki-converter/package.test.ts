import { expect, test, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { build } from "./core/package"

const locate = vi.hoisted(() => vi.fn())
vi.mock("sql.js/dist/sql-wasm-browser.js", () => ({
  default: async (options: { locateFile: () => string }) => {
    locate(options.locateFile())
    const { default: init } = await import("sql.js")
    return init()
  },
}))
vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
test("packages the SQLite collection with an empty media index", async () => {
  vi.mocked(createZip).mockResolvedValue(new Blob())
  await build("Test", [["Question", "Answer"]])
  expect(locate).toHaveBeenCalledWith(expect.stringContaining(".wasm"))
  const [items, , signal, progress] = vi.mocked(createZip).mock.calls[0]!
  expect(items.map((item) => item.path)).toEqual(["collection.anki2", "media"])
  expect(items[0]!.file!.size).toBeGreaterThan(4096)
  expect(items[1]!.file!.size).toBe(2)
  expect(signal.aborted).toBe(false)
  progress({ path: "media", percent: 100 })
})
