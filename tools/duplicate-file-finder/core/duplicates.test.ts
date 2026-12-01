// @vitest-environment node
import { describe, expect, it, vi } from "vitest"

import { findDuplicates } from "./duplicates"

function file(path: string, contents: BlobPart) {
  const result = new File([contents], path.split("/").at(-1)!)
  if (path.includes("/"))
    Object.defineProperty(result, "webkitRelativePath", { value: path })
  return result
}

function scan(files: File[], progress = vi.fn()) {
  return findDuplicates(files, new AbortController().signal, progress)
}

describe("findDuplicates", () => {
  it("groups nested copies by content, orders groups by extra bytes, and leaves unique sizes unread", async () => {
    const unique = file("root/photo.png", "long and unique")
    const uniqueRead = vi.spyOn(unique, "slice")
    const progress = vi.fn()
    const report = await scan(
      [
        file("root/b/empty", ""),
        file("root/a/empty", ""),
        file("root/a/same.txt", "hi"),
        file("renamed.txt", "hi"),
        file("root/b/same.txt", "no"),
        file("root/backup/doc", "goodbye"),
        file("root/a/doc", "goodbye"),
        file("root/c/doc", "goodbye"),
        unique,
      ],
      progress
    )
    expect(report).toEqual({
      groups: [
        { size: 7, paths: ["root/a/doc", "root/backup/doc", "root/c/doc"] },
        { size: 2, paths: ["renamed.txt", "root/a/same.txt"] },
        { size: 0, paths: ["root/a/empty", "root/b/empty"] },
      ],
      unreadable: [],
      extraCopies: 4,
      extraBytes: 16,
    })
    expect(uniqueRead).not.toHaveBeenCalled()
    const calls = progress.mock.calls.map(([percent]) => percent)
    expect(calls).toEqual([...new Set(calls)].sort((a, b) => a - b))
    expect(calls.at(-1)).toBe(100)
  })

  it("reads through the last chunk when candidates only differ at the end", async () => {
    const prefix = new Uint8Array(2 * 1024 * 1024)
    const report = await scan([
      file("root/first.bin", new Blob([prefix, "a"])),
      file("root/second.bin", new Blob([prefix, "b"])),
      file("root/copy.bin", new Blob([prefix, "a"])),
    ])
    expect(report.groups).toEqual([
      { size: prefix.length + 1, paths: ["root/copy.bin", "root/first.bin"] },
    ])
  })

  it("never reads unmatched sizes, including an empty selection", async () => {
    const progress = vi.fn()
    const input = file("root/a", "hello")
    const read = vi.spyOn(input, "slice")
    const expected = {
      groups: [],
      unreadable: [],
      extraCopies: 0,
      extraBytes: 0,
    }
    await expect(scan([], progress)).resolves.toEqual(expected)
    await expect(
      scan([input, file("root/b", "hi")], progress)
    ).resolves.toEqual(expected)
    expect(read).not.toHaveBeenCalled()
    expect(progress).not.toHaveBeenCalled()
  })

  it("reports an unreadable candidate and retains the readable results", async () => {
    const unreadable = file("root/missing.txt", "hi")
    vi.spyOn(unreadable, "slice").mockImplementation(() => {
      throw new Error("could not read")
    })
    await expect(
      scan([unreadable, file("root/b", "hi"), file("root/a", "hi")])
    ).resolves.toMatchObject({
      unreadable: ["root/missing.txt"],
      groups: [{ size: 2, paths: ["root/a", "root/b"] }],
      extraCopies: 1,
      extraBytes: 2,
    })
  })

  it("stops reading candidates when the scan is cancelled", async () => {
    const controller = new AbortController()
    const source = file("root/a.bin", "abc")
    const other = file("root/b.bin", "abc")
    const readOther = vi.spyOn(other, "slice")
    vi.spyOn(source, "slice").mockImplementation(() => {
      controller.abort()
      return new Blob(["abc"])
    })
    await expect(
      findDuplicates([source, other], controller.signal, vi.fn())
    ).rejects.toMatchObject({ name: "AbortError" })
    expect(readOther).not.toHaveBeenCalled()
  })
})
