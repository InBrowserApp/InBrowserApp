import { addressParser } from "postal-mime"
import { composeEmail, smtpMailboxes } from "@workspace/email/compose"
import type { openPst } from "@workspace/email/pst"

export type Archive = Awaited<ReturnType<typeof openPst>>
export type Folder = { id: number; label: string; count: number }

export function listFolders(archive: Archive): Folder[] {
  const counts = new Map<number, number>()
  for (const { folder } of archive.messages) {
    counts.set(folder, (counts.get(folder) ?? 0) + 1)
  }
  return archive.folderDetails.flatMap(({ label }, id) => {
    const count = counts.get(id)
    return count ? [{ id, label, count }] : []
  })
}

function messageIds(value: string) {
  return (value.match(/<[^<>\s]+@[^<>\s]+>/g) ?? []).join(" ")
}

function separator(date: string, sender: string) {
  const [day, number, month, year, time] = new Date(date || 0)
    .toUTCString()
    .replace(",", "")
    .split(" ")
  return `From ${sender} ${day} ${month} ${Number(number).toString().padStart(2)} ${time} ${year}\n`
}

function exportMessage(record: ReturnType<Archive["readForExport"]>) {
  const { email } = record
  const archiveHeaders = new Map<string, string>()
  for (const line of record.headers
    .split(/\r?\n\r?\n/, 1)[0]!
    .replace(/\r?\n[ \t]+/g, " ")
    .split(/\r?\n/)) {
    const colon = line.indexOf(":")
    if (colon < 1) continue
    const key = line.slice(0, colon).toLowerCase()
    if (!archiveHeaders.has(key))
      archiveHeaders.set(key, line.slice(colon + 1).trim())
  }
  const originalDate = archiveHeaders.get("date") ?? ""
  const date = Number.isFinite(Date.parse(originalDate))
    ? originalDate
    : email.date
  function addresses(field: "from" | "to" | "cc" | "bcc") {
    const saved = smtpMailboxes(addressParser(archiveHeaders.get(field) ?? ""))
    return saved.length ? saved : smtpMailboxes(addressParser(email[field]))
  }
  const from = addresses("from")
  const attachments = email.attachments.filter((item) => item.bytes)
  const raw = composeEmail(
    { ...email, date, attachments },
    {
      from,
      to: addresses("to"),
      cc: addresses("cc"),
      bcc: addresses("bcc"),
      outlookLabels: {
        From: email.from,
        To: email.to,
        Cc: email.cc,
        Bcc: email.bcc,
      },
      messageId: messageIds(
        archiveHeaders.get("message-id") || record.messageId
      ),
      inReplyTo: messageIds(
        archiveHeaders.get("in-reply-to") || record.inReplyTo
      ),
      references: messageIds(archiveHeaders.get("references") ?? ""),
    }
  )
  const envelope = separator(date, from[0]?.address || "MAILER-DAEMON")
  return {
    content:
      envelope +
      raw
        .replace(/\r\n/g, "\n")
        .replace(/^>*From /gm, ">$&")
        .trimEnd() +
      "\n\n",
    partial: Boolean(
      email.notices.length || attachments.length !== email.attachments.length
    ),
  }
}

export function exportFolder(archive: Archive, folder: number) {
  const details = archive.folderDetails[folder]
  if (!details) return null
  const messages: Blob[] = []
  let partial = details.incomplete
  for (const [id, summary] of archive.messages.entries()) {
    if (summary.folder !== folder) continue
    try {
      const result = exportMessage(archive.readForExport(id))
      messages.push(new Blob([result.content]))
      partial ||= result.partial
    } catch {
      partial = true
    }
  }
  if (!messages.length) return null
  const name = details.name
    // oxlint-disable-next-line no-control-regex -- Remove characters that are invalid in filenames.
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")
    .replace(/[. ]+$/, "")
  return {
    file: new Blob(messages, { type: "application/mbox" }),
    filename: `${name || "mail"}.mbox`,
    count: messages.length,
    partial,
  }
}
