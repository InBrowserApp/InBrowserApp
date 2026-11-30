import { indexMbox, readMboxMessage } from "@workspace/email/mbox"
import { attachmentsForEmail } from "./core/attachments"
import { failure } from "./core/errors"
import { safeNames } from "./core/names"
import { createZip } from "./core/zip"

export async function exportArchive(
  file: Blob,
  onProgress: (done: number, total: number) => void
) {
  const entries = await indexMbox(file)
  const total = entries.length
  const digits = String(total).length
  let skipped = 0
  let count = 0

  async function* files() {
    let lastPercent = -1
    for (const [index, entry] of entries.entries()) {
      const percent = Math.floor((index / total) * 100)
      if (percent !== lastPercent) {
        onProgress(index, total)
        lastPercent = percent
      }
      let attachments
      try {
        const email = await readMboxMessage(file, entry)
        attachments = attachmentsForEmail({
          notices: email.notices,
          attachments: email.attachments.filter(
            (item) =>
              (item.kind !== "inline" || (!!item.name && !item.cid)) &&
              !/^message\/external-body$/i.test(item.type)
          ),
        })
      } catch (reason) {
        if (reason instanceof RangeError || failure(reason) === "resource")
          throw reason
        skipped++
        continue
      }
      const number = String(index + 1).padStart(digits, "0")
      const subject = Array.from(entry.subject).slice(0, 48).join("")
      const folder = safeNames([
        subject ? `${number} - ${subject}` : number,
      ])[0]!
      for (const item of attachments) {
        count++
        yield { filename: `${folder}/${item.filename}`, file: item.file }
      }
    }
  }

  const zip = await createZip(files())
  return { zip: count ? zip : null, count, skipped }
}
