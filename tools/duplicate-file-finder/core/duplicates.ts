import type { IHasher } from "hash-wasm"

type FileGroup = Readonly<{ size: number; paths: readonly string[] }>

export type DuplicateReport = Readonly<{
  groups: readonly FileGroup[]
  unreadable: readonly string[]
  extraCopies: number
  extraBytes: number
}>

const CHUNK_SIZE = 2 * 1024 * 1024

async function digest(
  file: File,
  hasher: IHasher,
  signal: AbortSignal,
  onRead: (bytes: number) => void
) {
  hasher.init()
  for (let start = 0; start < file.size; start += CHUNK_SIZE) {
    const end = Math.min(start + CHUNK_SIZE, file.size)
    const chunk = await file.slice(start, end).arrayBuffer()
    signal.throwIfAborted()
    hasher.update(new Uint8Array(chunk))
    onRead(end)
  }
  return hasher.digest()
}

export async function findDuplicates(
  files: readonly File[],
  signal: AbortSignal,
  onProgress: (percent: number) => void
): Promise<DuplicateReport> {
  const bySize = new Map<number, File[]>()
  for (const file of files) {
    const bucket = bySize.get(file.size) ?? []
    bucket.push(file)
    bySize.set(file.size, bucket)
  }

  const candidates = [...bySize].filter(([, bucket]) => bucket.length > 1)
  if (!candidates.length) {
    return { groups: [], unreadable: [], extraCopies: 0, extraBytes: 0 }
  }

  const { createSHA256 } = await import("hash-wasm")
  const hasher = await createSHA256()
  const totalBytes = candidates.reduce(
    (sum, [size, bucket]) => sum + Math.max(1, size) * bucket.length,
    0
  )
  let completedBytes = 0
  let progress = 0
  function reportProgress(bytes: number) {
    const percent = Math.floor(((completedBytes + bytes) / totalBytes) * 100)
    if (percent > progress) {
      progress = percent
      onProgress(percent)
    }
  }

  const groups: FileGroup[] = []
  const unreadable: string[] = []
  let extraCopies = 0
  let extraBytes = 0
  for (const [size, bucket] of candidates) {
    const byDigest = new Map<string, string[]>()
    for (const file of bucket) {
      signal.throwIfAborted()
      const path = file.webkitRelativePath || file.name
      try {
        const hex = await digest(file, hasher, signal, reportProgress)
        const paths = byDigest.get(hex) ?? []
        paths.push(path)
        byDigest.set(hex, paths)
      } catch {
        signal.throwIfAborted()
        unreadable.push(path)
      }
      const work = Math.max(1, size)
      reportProgress(work)
      completedBytes += work
    }
    for (const paths of byDigest.values()) {
      if (paths.length < 2) continue
      groups.push({ size, paths: paths.sort() })
      extraCopies += paths.length - 1
      extraBytes += (paths.length - 1) * size
    }
  }
  groups.sort(
    (a, b) => (b.paths.length - 1) * b.size - (a.paths.length - 1) * a.size
  )
  return { groups, unreadable: unreadable.sort(), extraCopies, extraBytes }
}
