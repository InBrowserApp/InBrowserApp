// @vitest-environment node
import { createHash } from "node:crypto"
import { expect, test, vi } from "vitest"
import { verifyList } from "./list"

function file(path: string, body = "hello") {
  const f = new File([body], path.split("/").at(-1)!)
  Object.defineProperty(f, "webkitRelativePath", { value: "Root/" + path })
  return f
}
const digest = createHash("sha256").update("hello").digest("hex")
const md5 = createHash("md5").update("hello").digest("hex")
const verify = (text: string, files: File[] = []) =>
  verifyList(text, files, new AbortController().signal, vi.fn())

test("matches exact paths, ignores repeated entries and only reads listed files", async () => {
  const untouched = file("extra")
  const slice = vi.spyOn(untouched, "slice")
  const progress = vi.fn()
  const text = [
    "# publisher",
    "",
    digest + "  ./x/release.zip",
    digest + " *y/release.zip",
    digest + "  x/release.zip",
    digest + "  release.zip",
    digest + "  X/release.zip",
    "MD5 (x/release.zip) = " + md5,
  ].join("\r\n")
  const result = await verifyList(
    text,
    [
      untouched,
      file("extra"),
      file("y/release.zip", "bad"),
      file("x/release.zip"),
    ],
    new AbortController().signal,
    progress
  )
  expect(result).toMatchObject({
    kind: "complete",
    unlisted: 2,
    checks: [
      { path: "x/release.zip", status: "matched", computed: digest },
      { path: "y/release.zip", status: "different" },
      { path: "release.zip", status: "missing" },
      { path: "X/release.zip", status: "missing" },
      { path: "x/release.zip", status: "matched", computed: md5 },
    ],
  })
  expect(slice).not.toHaveBeenCalled()
  expect(progress).toHaveBeenLastCalledWith(100)
})
test.each([
  "comment",
  digest + "  filename\0" + digest + "  second\0",
  digest,
  digest + "  ./",
  digest + "  ./../test",
  digest + "  /usr",
  digest + "  C:\\file",
  digest + "  a//b",
  digest + "  a/./b",
])("reports invalid lines without partial results for %s", async (line) => {
  expect(await verify("# list\n" + digest + "  hello\n" + line)).toEqual({
    kind: "error",
    message: "invalidLine",
    line: 3,
  })
})
test("rejects empty, conflicting and ambiguous inputs", async () => {
  expect(await verify("\n# comments only")).toMatchObject({
    message: "emptyList",
  })
  expect(
    await verify(digest + "  x\n" + "a".repeat(64) + " *./x")
  ).toMatchObject({ message: "conflict", line: 2 })
  expect(
    await verify(digest + "  x", [new File([], "x"), new File([], "x")])
  ).toMatchObject({ message: "duplicateName" })
})
test("continues past a file that cannot be read, preserving escaped characters", async () => {
  const bad = file("unreadable")
  vi.spyOn(bad, "slice").mockImplementation(() => {
    throw new Error("read error")
  })
  const result = await verify(
    digest + "  unreadable\n\\" + digest + "  file\\nname",
    [bad, new File(["hello"], "file\nname")]
  )
  expect(result).toMatchObject({
    checks: [
      { status: "unreadable" },
      { path: "file\nname", status: "matched" },
    ],
  })
})
test("aborts a check in progress without reporting a file error", async () => {
  const controller = new AbortController()
  const pending = file("a")
  vi.spyOn(pending, "slice").mockImplementation(() => {
    controller.abort()
    return new Blob([])
  })
  await expect(
    verifyList(digest + "  a", [pending], controller.signal, vi.fn())
  ).rejects.toMatchObject({ name: "AbortError" })
})

test("weights progress by bytes when a large file has many missing neighbors", async () => {
  const progress = vi.fn()
  const lines = [
    digest + "  x",
    ...Array.from({ length: 150 }, (_, i) => digest + "  missing" + i),
  ]
  await verifyList(
    lines.join("\n"),
    [new File([new Uint8Array(4 * 1024 * 1024)], "x")],
    new AbortController().signal,
    progress
  )
  expect(progress.mock.calls).toEqual([[50], [100]])
})
test("reports completion for empty files and absent paths", async () => {
  const progress = vi.fn()
  await verifyList(
    digest + "  x\n" + digest + "  missing",
    [new File([], "x")],
    new AbortController().signal,
    progress
  )
  expect(progress.mock.calls).toEqual([[50], [100]])
})
