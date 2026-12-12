import { hashFile, parseLine, type Checksum } from "./checksum"

type Listed = Checksum & { path: string }
export type Check = Listed & {
  status: "matched" | "different" | "missing" | "unreadable"
  computed?: string
}
export type Report = { kind: "complete"; checks: Check[]; unlisted: number }
type ErrorResult = {
  kind: "error"
  message: "invalidLine" | "emptyList" | "conflict" | "duplicateName"
  line?: number
}

function parseList(text: string): Listed[] | ErrorResult {
  const entries = new Map<string, Listed>()
  for (const [i, raw] of text.split(/\r?\n/).entries()) {
    const line = raw.trimStart()
    if (!line || line.startsWith("#")) continue
    const entry = parseLine(line)
    const path = entry?.filename?.replace(/^(?:\.\/)+/, "")
    if (
      !entry ||
      !path ||
      path.includes("\0") ||
      /^[a-z]:[/\\]/i.test(path) ||
      path.split("/").some((part) => !part || part === ".." || part === ".")
    ) {
      return { kind: "error", message: "invalidLine", line: i + 1 }
    }
    const { algorithm, hex } = entry
    const key = algorithm + "/" + path
    const previous = entries.get(key)
    if (previous && previous.hex !== hex)
      return { kind: "error", message: "conflict", line: i + 1 }
    entries.set(key, { path, algorithm, hex })
  }
  return entries.size
    ? [...entries.values()]
    : { kind: "error", message: "emptyList" }
}

export async function verifyList(
  text: string,
  files: File[],
  signal: AbortSignal,
  onProgress: (value: number) => void
): Promise<Report | ErrorResult> {
  const entries = parseList(text)
  if (!Array.isArray(entries)) return entries
  const listed = new Set(entries.map((entry) => entry.path))
  const selected = new Map<string, File>()
  for (const file of files) {
    const path = file.webkitRelativePath?.replace(/^[^/]+\//, "") || file.name
    if (!listed.has(path)) continue
    if (selected.has(path)) return { kind: "error", message: "duplicateName" }
    selected.set(path, file)
  }

  const checks: Check[] = []
  const totalBytes = entries.reduce(
    (total, { path }) => total + (selected.get(path)?.size ?? 0),
    0
  )
  const total = totalBytes || entries.length
  let done = 0
  let progress = 0
  function update(value: number) {
    const next = Math.floor(((done + value) * 100) / total)
    if (next > progress) {
      progress = next
      onProgress(next)
    }
  }
  for (const entry of entries) {
    signal.throwIfAborted()
    const file = selected.get(entry.path)
    const weight = totalBytes ? (file?.size ?? 0) : 1
    if (!file) {
      checks.push({ ...entry, status: "missing" })
    } else {
      try {
        const computed = await hashFile(
          file,
          entry.algorithm,
          signal,
          (percent) => update((weight * percent) / 100)
        )
        checks.push({
          ...entry,
          computed,
          status: computed === entry.hex ? "matched" : "different",
        })
      } catch {
        signal.throwIfAborted()
        checks.push({ ...entry, status: "unreadable" })
      }
    }
    done += weight
    update(0)
  }
  return { kind: "complete", checks, unlisted: files.length - selected.size }
}
