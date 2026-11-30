import { archiveFormats } from "@workspace/archive/formats"
import type { ArchiveEntry } from "@workspace/archive/types"
import { openWorkerArchive } from "@workspace/archive/worker"
import { BlobReader, TextWriter, ZipReader } from "@zip.js/zip.js"
import { afterEach, expect, it, vi } from "vitest"
import { convertArchive } from "./convert"

vi.mock("@workspace/archive/worker", () => ({ openWorkerArchive: vi.fn() }))

function entry(
  path: string,
  kind: ArchiveEntry["kind"] = "file"
): ArchiveEntry {
  return {
    path,
    kind,
    size: 0,
    compressedSize: null,
    modifiedAt: null,
    extension: "",
  }
}

function decoder(entries: ArchiveEntry[]) {
  const archive = {
    format: "rar" as const,
    entries,
    readEntry: vi.fn(async (path: string) => new Blob([path])),
    dispose: vi.fn(async () => {}),
  }
  vi.mocked(openWorkerArchive).mockResolvedValue(archive)
  return archive
}

function input(name: string, format: "rar" | "7z" = "rar") {
  return new File([new Uint8Array(archiveFormats[format].signatures[0])], name)
}

function convert(file: File, progress = vi.fn()) {
  return convertArchive(file, new AbortController().signal, progress)
}

afterEach(() => vi.resetAllMocks())

it("writes files and empty folders, reports special entries, and preserves Unicode paths", async () => {
  const archive = decoder([
    entry("folder/", "directory"),
    entry("folder/中文.txt"),
    entry("empty/", "directory"),
    entry("link", "symlink"),
  ])
  const progress = vi.fn()
  const result = await convert(input("Project.7Z", "7z"), progress)
  expect(result).toMatchObject({ name: "Project.zip", files: 1, skipped: true })
  expect(openWorkerArchive).toHaveBeenCalledWith(
    expect.any(File),
    "7z",
    expect.any(AbortSignal),
    { preservePaths: true, sequentialReads: true, entryOrder: "archive" }
  )
  expect(archive.readEntry.mock.calls).toEqual([["folder/中文.txt"]])
  expect(archive.dispose).toHaveBeenCalledOnce()
  expect(progress).toHaveBeenLastCalledWith(1)
  const zip = new ZipReader(new BlobReader(result.file))
  try {
    const entries = await zip.getEntries()
    expect(entries.map((item) => item.filename)).toEqual([
      "folder/",
      "folder/中文.txt",
      "empty/",
    ])
    const document = entries[1]!
    expect(document.directory).toBe(false)
    if (!document.directory)
      expect(await document.getData(new TextWriter())).toBe("folder/中文.txt")
  } finally {
    await zip.close()
  }
})

it("produces a valid ZIP for an empty source archive", async () => {
  decoder([])
  const result = await convert(input("empty.rar"))
  const zip = new ZipReader(new BlobReader(result.file))
  try {
    expect(await zip.getEntries()).toEqual([])
  } finally {
    await zip.close()
  }
  expect(result).toMatchObject({ files: 0, skipped: false })
})

it.each([["../example"], ["/example"], ["C:/example"], ["folder//file"]])(
  "rejects an unsafe output path %s before extracting files",
  async (path) => {
    const archive = decoder([entry(path)])
    await expect(convert(input("archive.rar"))).rejects.toMatchObject({
      code: "unsafePath",
    })
    expect(archive.readEntry).not.toHaveBeenCalled()
    expect(archive.dispose).toHaveBeenCalledOnce()
  }
)

it("rejects file and directory collisions before writing", async () => {
  const archive = decoder([entry("folder"), entry("folder/file.txt")])
  await expect(convert(input("conflict.rar"))).rejects.toMatchObject({
    code: "unsafePath",
  })
  expect(archive.readEntry).not.toHaveBeenCalled()
  expect(archive.dispose).toHaveBeenCalledOnce()
})

it("refuses to expose a partial ZIP when an entry cannot be read", async () => {
  const archive = decoder([entry("first.txt"), entry("locked.txt")])
  archive.readEntry
    .mockResolvedValueOnce(new Blob(["first"]))
    .mockRejectedValueOnce(new Error("Entry is encrypted"))
  await expect(convert(input("encrypted.rar"))).rejects.toMatchObject({
    code: "unreadable",
  })
  expect(archive.readEntry).toHaveBeenCalledTimes(2)
  expect(archive.dispose).toHaveBeenCalledOnce()
})

it("recognizes input by signature, and turns decoder startup failures into an actionable error", async () => {
  await expect(
    convert(new File(["not an archive"], "fake.rar"))
  ).rejects.toMatchObject({ code: "unsupported" })
  expect(openWorkerArchive).not.toHaveBeenCalled()
  vi.mocked(openWorkerArchive).mockRejectedValueOnce(
    new Error("decoder failed")
  )
  await expect(convert(input("damaged.rar"))).rejects.toMatchObject({
    code: "unreadable",
  })
})

it("releases the decoder if conversion is canceled", async () => {
  const archive = decoder([entry("first.txt"), entry("later.txt")])
  const controller = new AbortController()
  await expect(
    convertArchive(input("open.rar"), controller.signal, () =>
      controller.abort()
    )
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(archive.readEntry).toHaveBeenCalledOnce()
  expect(archive.dispose).toHaveBeenCalledOnce()
})
