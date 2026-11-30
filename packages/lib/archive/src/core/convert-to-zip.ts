import { BlobReader, BlobWriter, ZipWriter } from "@zip.js/zip.js"
import { openWorkerArchive } from "../workers/open-worker-archive"
import { archiveFormats } from "./formats"
import { hasCompleteRar } from "./rar-completion"
import { ArchiveError } from "./types"
import type { ArchiveEntry } from "./types"

export type ZipSourceFormat = "rar" | "7z"

export type ZipResult = {
  file: Blob
  name: string
  files: number
  skipped: boolean
}

// Require names that common desktop extractors can recreate without aliases.
// oxlint-disable-next-line no-control-regex
const unsafeName = /[<>:"\\|?*\u0000-\u001f\u007f]|[. ]$/
const reservedName = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i

function targetEntries(entries: readonly ArchiveEntry[]) {
  const regular = entries.filter(
    ({ kind, path }) =>
      kind === "file" || (kind === "directory" && path !== "./")
  )
  const names = new Map<string, { path: string; directory: boolean }>()
  for (const entry of regular) {
    const parts = entry.path.replace(/\/$/, "").split("/")
    let path = ""
    for (const [index, part] of parts.entries()) {
      if (!part || unsafeName.test(part) || reservedName.test(part))
        throw new ArchiveError(
          "unsafe-path",
          `Cannot preserve ${entry.path} in ZIP.`
        )
      path = path ? path + "/" + part : part
      const key = path.normalize("NFC").toLowerCase()
      const directory = index < parts.length - 1 || entry.kind === "directory"
      const previous = names.get(key)
      if (
        previous &&
        (previous.path !== path || !previous.directory || !directory)
      )
        throw new ArchiveError(
          "unsafe-path",
          `Cannot preserve ${entry.path} in ZIP.`
        )
      names.set(key, { path, directory })
    }
  }
  return regular
}

function unreadable(signal: AbortSignal): never {
  signal.throwIfAborted()
  throw new ArchiveError(
    "archive-read-failed",
    "Cannot read the whole archive."
  )
}

export async function convertArchive(
  file: File,
  format: ZipSourceFormat,
  signal: AbortSignal,
  onProgress: (progress: number) => void
): Promise<ZipResult> {
  signal.throwIfAborted()
  const {
    signatures,
    suffixes: [suffix],
  } = archiveFormats[format]
  const prefix = new Uint8Array(await file.slice(0, 64).arrayBuffer())
  if (!signatures.some((bytes) => bytes.every((byte, i) => prefix[i] === byte)))
    throw new ArchiveError(
      "unsupported-format",
      `Expected a ${archiveFormats[format].label} archive.`
    )
  if (format === "rar" && !(await hasCompleteRar(file, prefix)))
    unreadable(signal)

  const archive = await openWorkerArchive(file, format, signal, {
    preservePaths: true,
    sequentialReads: true,
    entryOrder: "archive",
  }).catch(() => unreadable(signal))

  try {
    const entries = targetEntries(archive.entries)
    const zip = new ZipWriter(new BlobWriter("application/zip"), {
      bufferedWrite: false,
      signal,
    })
    let files = 0
    try {
      for (const [index, entry] of entries.entries()) {
        signal.throwIfAborted()
        const directory = entry.kind === "directory"
        const bytes = directory
          ? undefined
          : await archive.readEntry(entry.path).catch(() => unreadable(signal))
        if (bytes && bytes.size !== entry.size) unreadable(signal)
        await zip.add(entry.path, bytes && new BlobReader(bytes), {
          directory,
          lastModDate: entry.modifiedAt ?? undefined,
          signal,
        })
        if (!directory) files++
        onProgress((index + 1) / entries.length)
      }
      const output = await zip.close()
      signal.throwIfAborted()
      const base = file.name.toLowerCase().endsWith(suffix)
        ? file.name.slice(0, -suffix.length)
        : file.name
      return {
        file: output,
        name: base + ".zip",
        files,
        skipped: archive.entries.some(
          ({ kind }) => kind === "symlink" || kind === "other"
        ),
      }
    } catch (error) {
      await zip.close().catch(() => {})
      throw error
    }
  } finally {
    await archive.dispose()
  }
}
