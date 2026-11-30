import { readFileSync } from "node:fs"
import PostalMime from "postal-mime"
import { expect, test } from "vitest"
import { convertEmail } from "./convert"
import { sampleEmail } from "./sample"

function fixture(name: string) {
  return new File(
    [Uint8Array.from(readFileSync(`tools/email-viewer/fixtures/${name}`))],
    name
  )
}

test("copies the exact EMLX message bytes and drops the Apple metadata", async () => {
  const result = await convertEmail(fixture("field-notes.emlx"))
  expect(new Uint8Array(await result.arrayBuffer())).toEqual(
    new Uint8Array(await fixture("field-notes.eml").arrayBuffer())
  )
  expect(result.type).toBe("message/rfc822")
  const sample = await convertEmail(sampleEmail())
  const email = await PostalMime.parse(await sample.arrayBuffer())
  expect(email.subject).toBe("Trail survey follow-up")
  expect(email.attachments[0]?.filename).toBe("survey-stops.txt")
})

test("reconstructs readable Outlook email with both body types and its embedded image", async () => {
  const result = await convertEmail(fixture("outlook-html.msg"))
  const email = await PostalMime.parse(await result.arrayBuffer())
  expect(email.subject).toBeTruthy()
  expect(email.from?.address).toContain("@")
  expect(email.to?.[0]?.address).toContain("@")
  expect(email.text).toBeTruthy()
  expect(email.html).toContain("cid:")
  expect(email.attachments).toHaveLength(2)
  expect(email.attachments[0]).toMatchObject({
    mimeType: "image/png",
    disposition: "inline",
  })
  const content = email.attachments[0]!.content
  expect(new Uint8Array(content as ArrayBuffer).slice(0, 4)).toEqual(
    Uint8Array.of(137, 80, 78, 71)
  )
  expect(
    new TextDecoder().decode(email.attachments[1]!.content as ArrayBuffer)
  ).toBe("Local attachment.")
})

test("keeps decoded Outlook ANSI text and rejects Outlook items it cannot reproduce", async () => {
  const result = await convertEmail(fixture("outlook-ansi.msg"))
  const email = await PostalMime.parse(await result.arrayBuffer())
  expect(email.subject).toMatch(/[А-Яа-я]/)
  await expect(convertEmail(fixture("outlook-calendar.msg"))).rejects.toThrow(
    "unsupported"
  )
  await expect(convertEmail(fixture("outlook-rtf-only.msg"))).rejects.toThrow(
    "unsupported"
  )
  await expect(convertEmail(fixture("outlook-signed.msg"))).rejects.toThrow(
    "unsupported"
  )
  await expect(convertEmail(fixture("outlook-protected.msg"))).rejects.toThrow(
    "protected"
  )
})

test("rejects incomplete Apple Mail messages and unrelated input", async () => {
  await expect(
    convertEmail(new File(["100\nSubject: cut short"], "cut.emlx"))
  ).rejects.toThrow("incomplete")
  await expect(
    convertEmail(new File([sampleEmail()], "sample.partial.emlx"))
  ).rejects.toThrow("incomplete")
  await expect(convertEmail(new File(["text"], "wrong.txt"))).rejects.toThrow(
    "invalid"
  )
  await expect(
    convertEmail(new File(["0\nnot a message"], "wrong.emlx"))
  ).rejects.toThrow("invalid")
})

test("looks for missing EMLX parts in MIME headers without rejecting literal body text", async () => {
  const emlx = (text: string) =>
    new File([`${text.length}\n${text}`], "example.emlx")
  const plain = [
    "Subject: MIME documentation",
    "Content-Type: text/plain",
    "",
    "X-Apple-Content-Length: 99",
    "Content-Type: multipart/mixed; boundary=example",
  ].join("\r\n")
  expect(await (await convertEmail(emlx(plain))).text()).toBe(plain)
  const partial = [
    "Subject: Only partly downloaded",
    'Content-Type: multipart/mixed; boundary="example"',
    "",
    "--example",
    "Content-Type: text/plain",
    "X-Apple-Content-Length: 99",
    "",
    "",
    "--example--",
  ].join("\r\n")
  await expect(convertEmail(emlx(partial))).rejects.toThrow("incomplete")
})
