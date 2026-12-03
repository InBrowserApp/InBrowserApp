import { decompress } from "woff2-encoder"
import { fontKind } from "./font"
import { decodeWoff } from "./woff"

export { decodeWoff } from "./woff"

export async function decodeFont(data: Uint8Array) {
  const kind = fontKind(data)
  if (kind === "woff2") return new Uint8Array(await decompress(data))
  if (kind === "woff") return decodeWoff(data)
  return data
}
