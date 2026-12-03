import { expect, test, vi } from "vitest"
import { indexMbox, readMboxEml, readMboxMessage } from "@workspace/email/mbox"

import { createMailbox } from "./archive"
import { exampleEmails } from "./example"

const signal = new AbortController().signal
const encoder = new TextEncoder()

function eml(name: string, ...parts: BlobPart[]) {
  return new File(parts, name, {
    lastModified: Date.UTC(2026, 11, 3),
    type: "message/rfc822",
  })
}

test("preserves message order, raw MIME bytes, nested attachments, and quoted From lines", async () => {
  const content = [
    "From: Sender <send@example.com>",
    "To: Archive <archive@example.com>",
    "Date: Mon, 30 Nov 2026 15:13:20 +0800",
    "Subject: =?UTF-8?B?QXJjaGl2ZSBjYWbDqQ==?=",
    "MIME-Version: 1.0",
    'Content-Type: multipart/mixed; boundary="archive"',
    "",
    "--archive",
    "Content-Type: text/plain; charset=iso-8859-1",
    "Content-Transfer-Encoding: 8bit",
    "",
    "From fake@example.com Mon Nov 30 07:13:20 2026",
    ">From a quoted line",
    "A caf\u00e9 visit",
    "--archive",
    'Content-Type: application/octet-stream; name="sample.bin"',
    'Content-Disposition: attachment; filename="sample.bin"',
    "Content-Transfer-Encoding: base64",
    "",
    "AP8QgA==",
    "--archive--",
    "",
  ].join("\r\n")
  const bytes = Uint8Array.from(content, (character) => character.charCodeAt(0))
  const [next] = exampleEmails()
  const result = await createMailbox(
    [eml("attachment.eml", bytes), next!],
    signal
  )

  expect(result.count).toBe(2)
  expect(result.skipped).toEqual([])
  const lines = await result.blob.text()
  expect(lines).toMatch(/^From send@example.com Mon Nov 30 07:13:20 2026\n/)
  expect(lines).toContain("\r\n>From fake@example.com")
  expect(lines).toContain("\r\n>>From a quoted line")
  const indexed = await indexMbox(result.blob)
  expect(indexed.map(({ subject }) => subject)).toEqual([
    "Archive café",
    "Project handover",
  ])
  expect(await readMboxEml(result.blob, indexed[0]!)).toEqual(bytes)
  const message = await readMboxMessage(result.blob, indexed[0]!)
  expect(message.attachments[0]).toMatchObject({
    name: "sample.bin",
    bytes: Uint8Array.of(0, 255, 16, 128),
  })
})

test("removes stale content-length, its continuation, and a leading BOM", async () => {
  const content =
    "\uFEFFSubject: Import\r\nContent-Length: 30\r\n\t999\r\nX-Trace: ok\r\n\r\nFrom body"
  const result = await createMailbox([eml("mail.eml", content)], signal)
  const indexed = await indexMbox(result.blob)
  expect(await result.blob.text()).toMatch(
    /^From MAILER-DAEMON Thu Dec  3 00:00:00 2026\n/
  )
  expect(indexed).toHaveLength(1)
  expect(await readMboxEml(result.blob, indexed[0]!)).toEqual(
    encoder.encode("Subject: Import\r\nX-Trace: ok\r\n\r\nFrom body\n")
  )
})

test("keeps a header-only message and skips empty, malformed, and unreadable inputs", async () => {
  const reading = eml("missing.eml", "Subject: Missing")
  vi.spyOn(reading, "arrayBuffer").mockRejectedValueOnce(
    new Error("unavailable")
  )
  const result = await createMailbox(
    [
      eml(
        "header.eml",
        "From: Sender <send@example.com>\nSubject: One\n  continued"
      ),
      eml("empty.eml"),
      eml("plain.eml", "arbitrary text"),
      eml("stale.eml", "Content-Length: 4\n\ntext"),
      reading,
    ],
    signal
  )
  expect(result.count).toBe(1)
  expect(result.skipped).toEqual([
    "empty.eml",
    "plain.eml",
    "stale.eml",
    "missing.eml",
  ])
  expect((await indexMbox(result.blob)).map(({ subject }) => subject)).toEqual([
    "One continued",
  ])
})

test("stops a batch when an in-flight read is canceled", async () => {
  const controller = new AbortController()
  const [first, next] = exampleEmails()
  vi.spyOn(first!, "arrayBuffer").mockImplementationOnce(async () => {
    controller.abort()
    return new ArrayBuffer(0)
  })
  const secondRead = vi.spyOn(next!, "arrayBuffer")
  await expect(
    createMailbox([first!, next!], controller.signal)
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(secondRead).not.toHaveBeenCalled()
})

test("skips single-header messages and uses a fallback for an unusable envelope date", async () => {
  const files = [
    ...exampleEmails(),
    eml("one.eml", "Subject: Sole header\r\n\r\nBody"),
    eml(
      "date.eml",
      "Date: Fri, 1 Jan 10000 12:00:00 +0000\nSubject: Unusable date\n\nBody\n"
    ),
  ]
  const { blob, skipped } = await createMailbox(files, signal)
  expect(skipped).toEqual(["one.eml"])
  const entries = await indexMbox(blob)
  expect(entries.map(({ subject }) => subject)).toEqual([
    "Project handover",
    "Re: Project handover",
    "Unusable date",
  ])
  expect(await blob.text()).toContain(
    "From MAILER-DAEMON Thu Dec  3 00:00:00 2026\nDate: Fri, 1 Jan 10000"
  )
})

test("preserves international header text containing a Unicode line separator", async () => {
  const content =
    "From: Sender <send@example.com>\nDate: Thu, 03 Dec 2026 09:00:00 +0000\nSubject: Note\u2028continued\n\nBody\n"
  const { blob, skipped } = await createMailbox(
    [eml("international.eml", content)],
    signal
  )
  expect(skipped).toEqual([])
  const [entry] = await indexMbox(blob)
  expect(await readMboxEml(blob, entry!)).toEqual(encoder.encode(content))
})
