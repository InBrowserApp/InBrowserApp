import { readRecords } from "@workspace/vcard/records"

export type Request = { file: File; size: number }
export async function split({ file, size }: Request) {
  if (!Number.isSafeInteger(size) || size < 1)
    return { kind: "invalidSize" } as const
  if (file.size > 32 * 1024 * 1024) return { kind: "tooLarge" } as const
  const cards = await readRecords(file, (bytes) => bytes, 20000).catch(
    (e: unknown) =>
      e instanceof RangeError ? ("tooLarge" as const) : ("invalid" as const)
  )
  if (typeof cards === "string") return { kind: cards }
  const count = Math.ceil(cards.length / size)
  if (count > 2000)
    return { kind: "tooMany", min: Math.ceil(cards.length / 2000) } as const
  const files: File[] = []
  for (let start = 0; start < cards.length; start += size) {
    const number = String(files.length + 1).padStart(4, "0")
    files.push(
      new File(
        cards.slice(start, start + size),
        "contacts-" + number + ".vcf",
        { type: "text/vcard" }
      )
    )
  }
  return { kind: "ready", files, size, total: cards.length } as const
}
