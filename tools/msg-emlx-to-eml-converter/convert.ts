import { composeEmail } from "@workspace/email/compose"
import { readCompleteEmlx } from "@workspace/email/mime"
import { readMsg } from "@workspace/email/msg"

async function convertMsg(data: ArrayBuffer) {
  const { email, envelope } = await readMsg(data, { attachmentBytes: "all" })
  if (
    email.notices.some((notice) => notice === "signed" || notice === "rtfOnly")
  )
    throw new Error("unsupported")
  if (email.notices.includes("attachmentError")) throw new Error("incomplete")

  return composeEmail(email, { ...envelope, from: [envelope.from] })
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
