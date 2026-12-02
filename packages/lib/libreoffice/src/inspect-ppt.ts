import { find, read } from "cfb"

const signature = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]

/** Check the legacy PowerPoint container before loading the office engine. */
export function readLegacyPresentation(input: ArrayBuffer) {
  const bytes = new Uint8Array(input)
  if (
    bytes.length < 512 ||
    signature.some((byte, index) => bytes[index] !== byte)
  )
    throw new Error("invalid")

  const container = read(bytes, { type: "array" })
  if (
    find(container, "EncryptedSummary") ||
    find(container, "EncryptedPackage")
  )
    throw new Error("protected")

  const current = find(container, "Current User")?.content
  const document = find(container, "PowerPoint Document")?.content
  if (!current || current.length < 20 || !document?.length)
    throw new Error("invalid")
  const user = new Uint8Array(current)
  if (new DataView(user.buffer).getUint32(12, true) === 0xf3d1c4df)
    throw new Error("protected")

  const pictures = find(container, "Pictures")?.content
  return {
    document: new Uint8Array(document),
    user,
    pictures: pictures ? new Uint8Array(pictures) : new Uint8Array(),
  }
}
