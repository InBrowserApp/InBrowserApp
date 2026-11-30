import { BlobReader, TextWriter, ZipReader } from "@zip.js/zip.js"
import { expect, test, vi } from "vitest"
import { exportArchive } from "./archive-export"

const envelope = "From - Mon Jan 3 12:30:00 2022\n"

function mail(subject: string, text: string) {
  return [
    envelope + `Subject: ${subject}`,
    'Content-Type: multipart/mixed; boundary="files"',
    "",
    "--files",
    "Content-Type: text/plain",
    "",
    "Message text",
    "X-Apple-Content-Length: 99",
    "--files",
    "Content-Type: text/plain",
    'Content-Disposition: attachment; filename="report.txt"',
    "",
    text,
    "--files",
    "Content-Type: image/png",
    "Content-Disposition: inline",
    "Content-ID: <signature>",
    "Content-Transfer-Encoding: base64",
    "",
    "AQID",
    "--files",
    'Content-Type: message/external-body; access-type="URL"; URL="https://example.test/report"',
    'Content-Disposition: attachment; filename="remote.txt"',
    "",
    "Content-Type: text/plain",
    "",
    "--files--",
    "",
    "",
  ].join("\n")
}

test("exports each message's attachments into a separate ZIP folder", async () => {
  const progress = vi.fn()
  const protectedMessage =
    envelope + "Subject: Encrypted\n\n-----BEGIN PGP MESSAGE-----\n"
  const file = new File(
    [
      mail("Invoice / July", "first"),
      protectedMessage,
      mail("Invoice / July", "second"),
    ],
    "Archive.mbox"
  )
  const result = await exportArchive(file, progress)
  expect(result).toMatchObject({ count: 2, skipped: 1 })
  expect(progress.mock.calls).toEqual([
    [0, 3],
    [1, 3],
    [2, 3],
  ])
  if (!result.zip) throw new Error("expected ZIP")
  const zip = new ZipReader(new BlobReader(result.zip))
  try {
    const files = (await zip.getEntries()).filter((entry) => !entry.directory)
    expect(files.map((file) => file.filename)).toEqual([
      "1 - Invoice _ July/report.txt",
      "3 - Invoice _ July/report.txt",
    ])
    expect(
      await Promise.all(files.map((file) => file.getData(new TextWriter())))
    ).toEqual(["first", "second"])
  } finally {
    await zip.close()
  }
})

test("reports an empty attachment result and rejects invalid mailboxes", async () => {
  await expect(
    exportArchive(new Blob([envelope, "Subject: Plain\n\nHi\n"]), vi.fn())
  ).resolves.toEqual({ zip: null, count: 0, skipped: 0 })
  await expect(exportArchive(new Blob(["Not MBOX"]), vi.fn())).rejects.toThrow(
    "invalid"
  )
})

test("keeps named standalone files that are displayed inline", async () => {
  const message = [
    envelope + "Subject: Invoice",
    "Content-Type: application/pdf",
    'Content-Disposition: inline; filename="invoice.pdf"',
    "",
    "%PDF-test",
  ].join("\n")
  const result = await exportArchive(new Blob([message]), vi.fn())
  expect(result).toMatchObject({ count: 1, skipped: 0 })
})

test("counts an unencoded attached email with missing parts as skipped", async () => {
  const message = [
    envelope + "Subject: Attached email",
    'Content-Type: multipart/mixed; boundary="outer"',
    "",
    "--outer",
    "Content-Type: message/rfc822",
    'Content-Disposition: attachment; filename="attached.eml"',
    "",
    "Subject: Incomplete original",
    "X-Apple-Content-Length: 99",
    "",
    "Partially downloaded",
    "--outer--",
    "",
  ].join("\n")
  await expect(exportArchive(new Blob([message]), vi.fn())).resolves.toEqual({
    zip: null,
    count: 0,
    skipped: 1,
  })
})
