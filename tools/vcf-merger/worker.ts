import { readCards, type Card, type ReadReply, type ReadRequest } from "./merge"

const encoder = new TextEncoder()

async function fingerprint({ bytes, key }: Card): Promise<Card> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(key))
  const hash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("")
  return { bytes, key: hash }
}

self.onmessage = async ({ data }: MessageEvent<ReadRequest>) => {
  for (const { id, file } of data) {
    let cards: ReadReply["cards"]
    try {
      cards = await Promise.all((await readCards(file)).map(fingerprint))
    } catch {
      cards = "unreadable"
    }
    self.postMessage({ id, cards } satisfies ReadReply)
  }
}
