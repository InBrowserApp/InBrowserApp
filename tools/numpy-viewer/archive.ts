import { BlobReader, ZipReader, type FileEntry } from "@zip.js/zip.js"
import { prefixLimit, readNpy } from "./npy"

export async function openNpz(file: Blob) {
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  const entries = await reader.getEntries()
  return entries.filter(
    (entry): entry is FileEntry =>
      !entry.directory && /\.npy$/i.test(entry.filename)
  )
}

export async function readNpzArray(entry: FileEntry, signal: AbortSignal) {
  const size = entry.uncompressedSize
  if (!Number.isSafeInteger(size) || size < 0)
    throw new Error("Invalid NPZ entry size")
  const prefix = new Uint8Array(Math.min(size, prefixLimit))
  const prefixComplete = new Error("Array preview prefix complete")
  let length = 0
  const writer = new WritableStream<Uint8Array>({
    write(chunk) {
      const count = Math.min(chunk.byteLength, prefix.length - length)
      prefix.set(chunk.subarray(0, count), length)
      length += count
      if (length === prefix.length && size > prefix.length) throw prefixComplete
      if (count < chunk.byteLength)
        throw new Error("NPZ entry exceeds its declared size")
    },
  })
  try {
    await entry.getData(writer, { signal, checkSignature: true })
  } catch (error) {
    if (error !== prefixComplete) throw error
  }
  signal.throwIfAborted()
  if (length !== prefix.length) throw new Error("Incomplete NPZ entry")
  return readNpy(prefix, size)
}
