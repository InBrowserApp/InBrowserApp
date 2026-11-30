import { archiveFormats } from "@workspace/archive/formats"
import type { ArchiveEntry } from "@workspace/archive/types"
import { openWorkerArchive } from "@workspace/archive/worker"
import { BlobReader, BlobWriter, ZipWriter } from "@zip.js/zip.js"
import { ConversionError } from "./types"
import type { ZipResult } from "./types"

const formats = ["rar", "7z"] as const

async function identify(file: File) {
  const prefix = new Uint8Array(await file.slice(0, 8).arrayBuffer())
  const format = formats.find((type) =>
    archiveFormats[type].signatures.some((signature) =>
      signature.every((byte, position) => prefix[position] === byte)
    )
  )
  if (!format) throw new ConversionError("unsupported")
  return format
}

function targetEntries(entries: readonly ArchiveEntry[]) {
  const regular = entries.filter(
    ({ kind }) => kind === "file" || kind === "directory"
  )
  const paths = new Set<string>()
  const files = new Set<string>()
  for (const entry of regular) {
    const path = entry.path.replace(/\/$/, "")
    const pieces = path.split("/")
    if (
      paths.has(path) ||
      /[:\0]/.test(path) ||
      pieces.some((part) => part === "" || part === "." || part === "..")
    )
      throw new ConversionError("unsafePath")
    paths.add(path)
    if (entry.kind === "file") files.add(path)
  }
  for (const path of paths) {
    let separator = path.lastIndexOf("/")
    while (separator > 0) {
      if (files.has(path.slice(0, separator)))
        throw new ConversionError("unsafePath")
      separator = path.lastIndexOf("/", separator - 1)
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
        skipped: entries.length !== archive.entries.length,
      }
    } catch (error) {
      await zip.close().catch(() => {})
      throw error
    }
  } finally {
    await archive.dispose()
  }
}
