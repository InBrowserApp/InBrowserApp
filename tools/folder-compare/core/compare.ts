export type FileChange = {
  path: string
  kind: "added" | "removed" | "modified"
}

const chunkSize = 1024 * 1024

function indexFiles(files: readonly File[]) {
  return new Map(
    files.map((file) => {
      const relative = file.webkitRelativePath
      return [relative.slice(relative.indexOf("/") + 1), file]
    })
  )
}

async function sameContents(before: File, after: File, signal: AbortSignal) {
  if (before.size !== after.size) return false

  for (let start = 0; start < before.size; start += chunkSize) {
    const end = start + chunkSize
    const [left, right] = await Promise.all([
      before.slice(start, end).arrayBuffer(),
      after.slice(start, end).arrayBuffer(),
    ])
    signal.throwIfAborted()
    const a = new Uint8Array(left)
    const b = new Uint8Array(right)
    for (let index = 0; index < a.length; index++) {
      if (a[index] !== b[index]) return false
    }
  }

  return true
}

export async function compareFolders(
  baseline: readonly File[],
  current: readonly File[],
  signal: AbortSignal
): Promise<FileChange[]> {
  signal.throwIfAborted()
  const before = indexFiles(baseline)
  const after = indexFiles(current)
  const paths = [...new Set([...before.keys(), ...after.keys()])].sort()
  const changes: FileChange[] = []
  for (const path of paths) {
    const oldFile = before.get(path)
    const newFile = after.get(path)
    if (!oldFile) changes.push({ path, kind: "added" })
    else if (!newFile) changes.push({ path, kind: "removed" })
    else if (!(await sameContents(oldFile, newFile, signal))) {
      changes.push({ path, kind: "modified" })
    }
  }
  return changes
}
