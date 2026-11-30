import { readMboxEml } from "@workspace/email/mbox"
import type { indexMbox } from "@workspace/email/mbox"
import { BlobWriter, Uint8ArrayReader, ZipWriter } from "@zip.js/zip.js"

type Entries = Awaited<ReturnType<typeof indexMbox>>

export async function exportMailbox(
  file: Blob,
  entries: Entries,
  onProgress: (percent: number) => void
) {
  const zip = new ZipWriter(new BlobWriter("application/zip"), {
    bufferedWrite: false,
    useWebWorkers: false,
    level: 1,
  })
  const digits = String(entries.length).length
  let lastPercent = 0
  for (const [index, entry] of entries.entries()) {
    const number = String(index + 1).padStart(digits, "0")
    const subject = Array.from(
      entry.subject.replace(/[\p{Cc}\p{Cf}<>:"/\\|?*]/gu, "_")
    )
      .slice(0, 58)
      .join("")
      .replace(/[. ]+$/, "")
    const name = subject ? `${number} - ${subject}.eml` : `${number}.eml`
    await zip.add(name, new Uint8ArrayReader(await readMboxEml(file, entry)))
    const percent = Math.floor(((index + 1) / entries.length) * 100)
    if (percent > lastPercent) {
      onProgress(percent)
      lastPercent = percent
    }
  }
  return zip.close()
}
