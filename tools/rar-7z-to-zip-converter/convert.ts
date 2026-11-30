import { archiveFormats } from "@workspace/archive/formats"
import type { ArchiveEntry } from "@workspace/archive/types"
import { openWorkerArchive } from "@workspace/archive/worker"
import { BlobReader, BlobWriter, ZipWriter } from "@zip.js/zip.js"
import { hasCompleteRar } from "./rar-completion"
import { ConversionError } from "./types"
import type { ZipResult } from "./types"

const formats = ["rar", "7z"] as const

async function identify(file: File) {
  const prefix = new Uint8Array(await file.slice(0, 64).arrayBuffer())
  const format = formats.find((type) =>
    archiveFormats[type].signatures.some((signature) =>
      signature.every((byte, position) => prefix[position] === byte)
    )
  )
  if (!format) throw new ConversionError("unsupported")
  if (format === "rar" && !(await hasCompleteRar(file, prefix)))
    throw new ConversionError("unreadable")
  return format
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
        throw new ConversionError("unsafePath")
      path = path ? path + "/" + part : part
      const key = path.normalize("NFC").toLowerCase()
      const directory = index < parts.length - 1 || entry.kind === "directory"
      const previous = names.get(key)
      if (
        previous &&
        (previous.path !== path || !previous.directory || !directory)
      )
        throw new ConversionError("unsafePath")
      names.set(key, { path, directory })
    }
  }
  return regular
}

function unreadable(signal: AbortSignal): never {
  signal.throwIfAborted()
  throw new ConversionError("unreadable")
}

export async function convertArchive(
  file: File,
  signal: AbortSignal,
  onProgress: (progress: number) => void
): Promise<ZipResult> {
  signal.throwIfAborted()
  const format = await identify(file)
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
      return {
        file: output,
        name: file.name.replace(/\.(?:rar|7z)$/i, "") + ".zip",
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
