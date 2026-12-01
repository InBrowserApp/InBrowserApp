// @vitest-environment node
import { describe, expect, it, vi } from "vitest"

import { compareFiles } from "./compare"

function run(first: Blob, second: Blob, progress = vi.fn()) {
  return compareFiles(first, second, new AbortController().signal, progress)
}

describe("compareFiles", () => {
  it("matches empty and identical files", async () => {
    const progress = vi.fn()
    await expect(run(new Blob(), new Blob(), progress)).resolves.toEqual({
      count: 0,
      differences: [],
    })
    expect(progress.mock.calls).toEqual([[100]])
    await expect(
      run(new Blob(["same bytes"]), new Blob(["same bytes"]))
    ).resolves.toEqual({ count: 0, differences: [] })
  })

  it("reports different bytes across a chunk boundary and counts extra bytes", async () => {
    const chunk = 2 * 1024 * 1024
    const first = new Uint8Array(chunk + 3)
    const second = new Uint8Array(chunk + 4)
    first[chunk - 1] = 127
    second[chunk - 1] = 128
    first[chunk] = 1
    second[chunk] = 2
    second[chunk + 3] = 254
    const progress = vi.fn()
    await expect(
      run(new Blob([first]), new Blob([second]), progress)
    ).resolves.toEqual({
      count: 3,
      differences: [
        { offset: chunk - 1, first: 127, second: 128 },
        { offset: chunk, first: 1, second: 2 },
        { offset: chunk + 3, first: null, second: 254 },
      ],
    })
    expect(progress.mock.calls).toEqual([[98], [99], [100]])
  })

  it("reports extra bytes in the first file after an identical prefix", async () => {
    await expect(run(new Blob(["same!"]), new Blob(["same"]))).resolves.toEqual(
      {
        count: 1,
        differences: [{ offset: 4, first: 33, second: null }],
      }
    )
    await expect(run(new Blob(), new Blob(["a"]))).resolves.toEqual({
      count: 1,
      differences: [{ offset: 0, first: null, second: 97 }],
    })
  })

  it("keeps only the first 64 differences while counting the full files", async () => {
    const first = new Blob([new Uint8Array(90).fill(7)])
    const second = new Blob([new Uint8Array(75).fill(8)])
    const readFirst = vi.spyOn(first, "slice")
    const report = await run(first, second)
    expect(report.count).toBe(90)
    expect(report.differences).toHaveLength(64)
    expect(report.differences.at(-1)).toEqual({
      offset: 63,
      first: 7,
      second: 8,
    })
    expect(readFirst.mock.calls).toEqual([[0, 75]])
  })

  it("does not repeat the same rounded percentage", async () => {
    const file = new Blob()
    Object.defineProperty(file, "size", { value: 105 * 2 * 1024 * 1024 })
    const progress = vi.fn()
    await expect(run(file, file, progress)).resolves.toEqual({
      count: 0,
      differences: [],
    })
    expect(progress.mock.calls).toEqual(
      Array.from({ length: 100 }, (_, i) => [i + 1])
    )
  })

  it("stops if cancellation occurs during comparison or the tail read", async () => {
    for (const [first, second] of [
      ["alpha", "bravo"],
      ["", "tail"],
    ] as const) {
      const controller = new AbortController()
      const right = new Blob([second])
      const left = new Blob([first])
      const progress = vi.fn()
      vi.spyOn(right, "slice").mockImplementation((start, end) => {
        controller.abort()
        return new Blob([second.slice(start, end)])
      })
      await expect(
        compareFiles(left, right, controller.signal, progress)
      ).rejects.toMatchObject({ name: "AbortError" })
      expect(progress).not.toHaveBeenCalled()
    }
  })
})
