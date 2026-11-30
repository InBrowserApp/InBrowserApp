import { Buffer } from "buffer"
import { readCompleteEmlx } from "@workspace/email/mime"
import { readMsg } from "@workspace/email/msg"
import { createMimeMessage } from "mimetext/browser"
import type { Address } from "postal-mime"

function encodedWords(value: string) {
  const characters = Array.from(value)
  const words = []
  // Eleven code points fit in an RFC 2047 encoded word even at four bytes each.
  for (let offset = 0; offset < characters.length; offset += 11) {
    const text = characters.slice(offset, offset + 11).join("")
    words.push(`=?UTF-8?B?${Buffer.from(text).toString("base64")}?=`)
  }
  return words.join("\r\n ")
}

function mailboxes(values: Address[]) {
  return values
    .flatMap((item) => item.group ?? [item])
    .flatMap(({ address, name }) => {
      if (!address || !/^[^\s<>@,;]+@[^\s<>@,;]+$/.test(address)) return []
      return [name ? `${encodedWords(name)} <${address}>` : `<${address}>`]
    })
    .join(",\r\n ")
}

function wrappedBase64(bytes: Uint8Array) {
  return (
    Buffer.from(bytes)
      .toString("base64")
      .match(/.{1,76}/g)
      ?.join("\r\n") ?? ""
  )
}

function filenameParameter(name: string) {
  const encoded = Array.from(
    new TextEncoder().encode(name),
    (byte) => "%" + byte.toString(16).padStart(2, "0")
  ).join("")
  const segments = encoded.match(/.{1,60}/g)!
  if (segments.length === 1) return `filename*=UTF-8''${segments[0]}`
  return segments
    .map(
      (segment, index) =>
        `filename*${index}*=${index ? "" : "UTF-8''"}${segment}`
    )
    .join(";\r\n ")
}

async function convertMsg(data: ArrayBuffer) {
  const { email, envelope } = await readMsg(data, { attachmentBytes: "all" })
  if (
    email.notices.some((notice) => notice === "signed" || notice === "rtfOnly")
  )
    throw new Error("unsupported")
  if (email.notices.includes("attachmentError")) throw new Error("incomplete")

  const message = createMimeMessage()
  const date = new Date(email.date)
  // Export the available headers with their original identities.
  for (const field of message.headers.fields)
    field.disabled = field.name !== "MIME-Version"
  const headers = {
    From: mailboxes([envelope.from]),
    To: mailboxes(envelope.to),
    Cc: mailboxes(envelope.cc),
    Bcc: mailboxes(envelope.bcc),
    Subject: encodedWords(email.subject),
    Date: Number.isFinite(date.getTime())
      ? date.toUTCString().replace("GMT", "+0000")
      : "",
    "Message-ID": envelope.messageId,
  }
  for (const [name, value] of Object.entries(headers))
    if (value) message.headers.setCustom({ name, value })
  const encoder = new TextEncoder()
  if (email.text || !email.html)
    message.addMessage({
      contentType: "text/plain",
      encoding: "base64",
      data: wrappedBase64(encoder.encode(email.text)),
    })
  if (email.html)
    message.addMessage({
      contentType: "text/html",
      encoding: "base64",
      data: wrappedBase64(encoder.encode(email.html)),
    })
  for (const [index, attachment] of email.attachments.entries()) {
    if (!attachment.bytes) throw new Error("incomplete")
    const fallback = `attachment-${index + 1}`
    const name = attachment.name || fallback
    const nested = attachment.kind === "nested"
    const filename = nested && !/\.msg$/i.test(name) ? name + ".msg" : name
    const cid =
      attachment.cid && /^[^\s<>]+$/.test(attachment.cid) ? attachment.cid : ""
    const inline = attachment.kind === "inline" && Boolean(cid)
    const type = /^(?!message\/|multipart\/)[\w.+-]+\/[\w.+-]+$/i.test(
      attachment.type
    )
      ? attachment.type
      : "application/octet-stream"
    const part = message.addAttachment({
      filename: fallback,
      contentType: type,
      data: wrappedBase64(attachment.bytes),
      inline,
      headers: cid ? { "Content-ID": `<${cid}>` } : {},
    })
    part.setHeader("Content-Type", type)
    part.setHeader(
      "Content-Disposition",
      `${inline ? "inline" : "attachment"};\r\n ${filenameParameter(filename)}`
    )
  }
  return message.asRaw()
}

export async function convertEmail(file: File) {
  const format = /\.(emlx|msg)$/i.exec(file.name)?.[1]?.toLowerCase()
  if (!format) throw new Error("invalid")
  if (/\.partial\.emlx$/i.test(file.name)) throw new Error("incomplete")
  const input = await file.arrayBuffer()
  const message =
    format === "emlx"
      ? readCompleteEmlx(new Uint8Array(input))
      : await convertMsg(input)
  return new Blob([message], { type: "message/rfc822" })
}
