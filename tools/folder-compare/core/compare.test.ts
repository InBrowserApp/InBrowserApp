import { expect, test, vi } from "vitest"

import { compareFolders } from "./compare"

function file(path: string, value: string, lastModified = 1) {
  return Object.defineProperty(
    new File([value], path.split("/").at(-1)!, { lastModified }),
    "webkitRelativePath",
    { value: path }
  )
}

test("matches nested paths across roots and sorts only changed files", async () => {
  const before = [
    file("backup/team/report.txt", "v1"),
    file("backup/old.txt", "gone"),
    file("backup/Case.txt", "same"),
    file("backup/same.txt", "same"),
    file("backup/size.txt", "short"),
    file("backup/empty.txt", ""),
  ]
  const after = [
    file("current/team/report.txt", "v2"),
    file("current/new.txt", "new"),
    file("current/case.txt", "same"),
    file("current/same.txt", "same", 2),
    file("current/size.txt", "longer"),
    file("current/empty.txt", ""),
  ]
  expect(await compareFolders(before, after)).toEqual([
    { path: "Case.txt", kind: "removed" },
    { path: "case.txt", kind: "added" },
    { path: "new.txt", kind: "added" },
    { path: "old.txt", kind: "removed" },
    { path: "size.txt", kind: "modified" },
    { path: "team/report.txt", kind: "modified" },
  ])
})

test("reads beyond the first chunk", async () => {
  const prefix = "x".repeat(1024 * 1024)
  expect(
    await compareFolders(
      [file("backup/check.bin", prefix + "a")],
      [file("current/check.bin", prefix + "b")]
    )
  ).toEqual([{ path: "check.bin", kind: "modified" }])
})

test("rejects instead of returning an incomplete report when a file is unreadable", async () => {
  const before = file("backup/a", "a")
  vi.spyOn(before, "slice").mockImplementation(() => {
    throw new DOMException("File changed", "NotReadableError")
  })
  await expect(
    compareFolders([before], [file("current/a", "b")])
  ).rejects.toThrow("File changed")
})
