import { readFile } from "node:fs/promises"
import { BlobReader, TextWriter, ZipReader } from "@zip.js/zip.js"
import { afterEach, expect, it, vi } from "vitest"
import { openWorkerArchive } from "../workers/open-worker-archive"
import { convertArchive, type ZipSourceFormat } from "./convert-to-zip"
import { archiveFormats } from "./formats"
import type { ArchiveEntry } from "./types"

vi.mock("../workers/open-worker-archive", () => ({
  openWorkerArchive: vi.fn(),
}))

function entry(
  path: string,
  kind: ArchiveEntry["kind"] = "file"
): ArchiveEntry {
  return {
    path,
    kind,
    size: kind === "file" ? new TextEncoder().encode(path).length : 0,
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

function input(name: string, format: ZipSourceFormat = "rar") {
  // Minimal unencrypted RAR 4 main and complete end headers. The worker is
  // mocked in these tests; real compressed fixtures cover the parser boundary.
  const bytes =
    format === "rar"
      ? Uint8Array.of(
          ...archiveFormats.rar.signatures[0],
          0xcf,
          0x90,
          0x73,
          0,
          0,
          13,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0xc4,
          0x3d,
          0x7b,
          0,
          0x40,
          7,
          0
        )
      : new Uint8Array(archiveFormats["7z"].signatures[0])
  return new File([bytes], name)
}

function convert(
  file: File,
  format: ZipSourceFormat = "rar",
  progress = vi.fn()
) {
  return convertArchive(file, format, new AbortController().signal, progress)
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
  const result = await convert(input("Project.7Z", "7z"), "7z", progress)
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
  expect(result).toMatchObject({ name: "empty.zip", files: 0, skipped: false })
})

it.each([
  ["rar", "7z"],
  ["7z", "rar"],
] as const)(
  "rejects %s content with a .%s filename before invoking the decoder",
  async (actual, expected) => {
    await expect(
      convert(input(`archive.${expected}`, actual), expected)
    ).rejects.toMatchObject({
      code: "unsupported-format",
    })
    expect(openWorkerArchive).not.toHaveBeenCalled()
  }
)

it.each([
  ["../example"],
  ["/example"],
  ["C:/example"],
  ["folder//file"],
  ["folder/.. /file"],
  ["notes."],
  ["CON.txt"],
  ["file?.txt"],
])("rejects an unsafe output path %s before extracting files", async (path) => {
  const archive = decoder([entry(path)])
  await expect(convert(input("archive.rar"))).rejects.toMatchObject({
    code: "unsafe-path",
  })
  expect(archive.readEntry).not.toHaveBeenCalled()
  expect(archive.dispose).toHaveBeenCalledOnce()
})

it.each([
  ["folder", "folder/file.txt"],
  ["Report.txt", "report.txt"],
  ["One/report.txt", "one/notes.txt"],
  ["café.txt", "café.txt"],
])(
  "rejects collisions between %s and %s before writing",
  async (first, second) => {
    const archive = decoder([entry(first), entry(second)])
    await expect(convert(input("conflict.rar"))).rejects.toMatchObject({
      code: "unsafe-path",
    })
    expect(archive.readEntry).not.toHaveBeenCalled()
    expect(archive.dispose).toHaveBeenCalledOnce()
  }
)

it("refuses to expose a partial ZIP when an entry cannot be read", async () => {
  const archive = decoder([entry("first.txt"), entry("locked.txt")])
  archive.readEntry
    .mockResolvedValueOnce(new Blob(["first.txt"]))
    .mockRejectedValueOnce(new Error("Entry is encrypted"))
  await expect(convert(input("encrypted.rar"))).rejects.toMatchObject({
    code: "archive-read-failed",
  })
  expect(archive.readEntry).toHaveBeenCalledTimes(2)
  expect(archive.dispose).toHaveBeenCalledOnce()
})

it("recognizes input by signature, and turns decoder startup failures into an actionable error", async () => {
  await expect(
    convert(new File(["not an archive"], "fake.rar"))
  ).rejects.toMatchObject({ code: "unsupported-format" })
  expect(openWorkerArchive).not.toHaveBeenCalled()
  vi.mocked(openWorkerArchive).mockRejectedValueOnce(
    new Error("decoder failed")
  )
  await expect(convert(input("damaged.rar"))).rejects.toMatchObject({
    code: "archive-read-failed",
  })
})

it("releases the decoder if conversion is canceled", async () => {
  const archive = decoder([entry("first.txt"), entry("later.txt")])
  const controller = new AbortController()
  await expect(
    convertArchive(input("open.rar"), "rar", controller.signal, () =>
      controller.abort()
    )
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(archive.readEntry).toHaveBeenCalledOnce()
  expect(archive.dispose).toHaveBeenCalledOnce()
})

it("rejects a short extraction even when the decoder returns it without error", async () => {
  const archive = decoder([entry("incomplete.txt")])
  archive.readEntry.mockResolvedValueOnce(new Blob([""]))
  await expect(convert(input("archive.rar"))).rejects.toMatchObject({
    code: "archive-read-failed",
  })
  expect(archive.dispose).toHaveBeenCalledOnce()
})

it.each([
  ["rar4.rar", 90],
  ["rar5-solid.rar", 68],
])(
  "rejects %s truncated at byte %d before decoding",
  async (filename, length) => {
    const bytes = await readFile(
      "packages/lib/archive/src/fixtures/" + filename
    )
    const file = new File([new Uint8Array(bytes.subarray(0, length))], filename)
    await expect(convert(file)).rejects.toMatchObject({
      code: "archive-read-failed",
    })
    expect(openWorkerArchive).not.toHaveBeenCalled()
  }
)

it.each(["rar4.rar", "rar5-solid.rar"])(
  "accepts the closing record of %s",
  async (filename) => {
    const bytes = await readFile(
      "packages/lib/archive/src/fixtures/" + filename
    )
    decoder([])
    const result = await convert(new File([new Uint8Array(bytes)], filename))
    expect(result.files).toBe(0)
  }
)
