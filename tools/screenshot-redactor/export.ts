import { ZipWriter, BlobWriter, BlobReader } from "@zip.js/zip.js"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { screenshotPng } from "./png"
import type { Cover } from "./regions"

type Entry = { file: File; covers: readonly Cover[] }

function filename(file: File, prefix: string) {
  const stem = file.name
    .replace(/\.[^.]*$/, "")
    .replace(/[<>:"|?*\p{Cc}]/gu, "_")
  return fitDownloadName(`${prefix}${stem || "screenshot"}-redacted.png`)
}

// Export is verified by unpacking the real browser download and sampling pixels.
/* v8 ignore start */
export async function exportScreenshots(entries: readonly Entry[]) {
  const [first] = entries as readonly [Entry, ...Entry[]]
  if (entries.length === 1) {
    const { png } = await screenshotPng(first.file, first.covers)
    return { blob: png, name: filename(first.file, "") }
  }

  const writer = new ZipWriter(new BlobWriter("application/zip"), { level: 0 })
  try {
    for (const [index, entry] of entries.entries()) {
      const { png } = await screenshotPng(entry.file, entry.covers)
      const prefix = String(index + 1).padStart(
        String(entries.length).length,
        "0"
      )
      await writer.add(filename(entry.file, `${prefix}-`), new BlobReader(png))
    }
    return { blob: await writer.close(), name: "redacted-screenshots.zip" }
  } catch (error) {
    await writer.close().catch(() => {})
    throw error
  }
}
/* v8 ignore stop */
