import { openEmail } from "@workspace/email"
import { attachmentsForEmail } from "./attachments"

export async function convert(file: File, signal: AbortSignal) {
  const email = await openEmail(file, signal, { attachmentBytes: "all" })
  signal.throwIfAborted()
  const attachments = attachmentsForEmail(email)
  signal.throwIfAborted()
  return { subject: email.subject, from: email.from, attachments }
}
