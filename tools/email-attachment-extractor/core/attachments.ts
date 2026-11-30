import type { Email } from "@workspace/email"
import { safeNames } from "./names"

export function attachmentsForEmail({
  attachments,
  notices,
}: Pick<Email, "attachments" | "notices">) {
  if (notices.some((notice) => ["partial", "attachmentError"].includes(notice)))
    throw new Error("incomplete")
  const names = safeNames(
    attachments.map((item) => {
      const extension =
        item.type === "application/vnd.ms-outlook" ? ".msg" : ".eml"
      return item.kind === "nested" &&
        !item.name.toLowerCase().endsWith(extension)
        ? `${item.name || "message"}${extension}`
        : item.name
    })
  )
  return attachments.map((item, index) => {
    if (/^message\/external-body$/i.test(item.type))
      throw new Error("unsupported")
    if (!item.bytes) throw new Error("incomplete")
    return {
      name: item.name,
      filename: names[index]!,
      kind: item.kind,
      file: new Blob([item.bytes], { type: "application/octet-stream" }),
    }
  })
}
