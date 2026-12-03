import { guessMimeType } from "../core/mime"
import type createLibarchive from "../vendor/libarchive.d.mts"

type Module = Awaited<ReturnType<typeof createLibarchive>>

export type ZipRecovery = {
  entries: { path: string; file: File }[]
  skipped: string[]
  partial: boolean
}

// oxlint-disable-next-line no-control-regex -- Reject names that cannot safely be extracted on common filesystems.
const unsafeName = /[<>:"|?*\u0000-\u001f\u007f]|[. ]$/
const reservedName = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i

function candidatePath(original: string) {
  const path = original.replace(/\\/g, "/").replace(/^(?:\.\/)+/, "")
  const parts = path.split("/")
  if (
    parts.some(
      (part) => !part || unsafeName.test(part) || reservedName.test(part)
    )
  )
    return
  return { path, parts }
}

export function recoverZipEntries(
  module: Module,
  read: (parts: ArrayBuffer[]) => void
): ZipRecovery {
  const entries: ZipRecovery["entries"] = []
  const skipped: string[] = []
  const files = new Set<string>()
  const directories = new Set<string>()
  let status = module._viewer_next()
  // ARCHIVE_WARN can still carry a usable entry header. Data reads verify the CRC.
  while (status === 0 || status === -20) {
    const kind = module._viewer_kind()
    if (kind !== 0o040000) {
      const original = module.UTF8ToString(module._viewer_path())
      const candidate = candidatePath(original)
      const key = candidate?.path.normalize("NFC").toLowerCase()
      if (
        kind === 0o100000 &&
        !module._viewer_encrypted() &&
        candidate &&
        key
      ) {
        const prefixes = candidate.parts.slice(0, -1).map((_, index) =>
          candidate.parts
            .slice(0, index + 1)
            .join("/")
            .normalize("NFC")
            .toLowerCase()
        )
        if (
          !files.has(key) &&
          !directories.has(key) &&
          !prefixes.some((prefix) => files.has(prefix))
        ) {
          try {
            const parts: ArrayBuffer[] = []
            read(parts)
            const mtime = module._viewer_mtime()
            const file = new File(parts, candidate.parts.at(-1)!, {
              type: guessMimeType(candidate.path),
              lastModified: Number.isFinite(mtime) ? mtime : undefined,
            })
            entries.push({ path: candidate.path, file })
            files.add(key)
            for (const prefix of prefixes) directories.add(prefix)
          } catch {
            skipped.push(original)
          }
        } else {
          skipped.push(original)
        }
      } else {
        skipped.push(original)
      }
    }
    status = module._viewer_next()
  }
  return { entries, skipped, partial: status !== 1 }
}
