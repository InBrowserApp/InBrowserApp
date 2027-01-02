import { readRecords } from "@workspace/vcard/records"
import { readContactDetails } from "@workspace/vcard/read"

type Group = { kind: "phone" | "email"; value: string; ids: number[] }
export type Book = {
  cards: (ReturnType<typeof readContactDetails> & { bytes: Blob })[]
  groups: Group[]
  matches: number
}

export async function inspect(file: Blob): Promise<Book | "large" | "invalid"> {
  if (file.size > 16 * 1024 * 1024) return "large"
  const decoder = new TextDecoder("utf-8", { fatal: true })
  const groups = new Map<string, Group>()
  try {
    const cards = await readRecords(
      file,
      (bytes, _text, _version, raw) => {
        const details = readContactDetails(decoder.decode(raw))
        return { ...details, bytes }
      },
      10000
    )
    cards.forEach(({ emails, phones }, id) => {
      function add(kind: Group["kind"], value: string) {
        const group = groups.get(value)
        if (!group) groups.set(value, { kind, value, ids: [id] })
        else if (group.ids.at(-1) !== id) group.ids.push(id)
      }
      for (const email of emails) {
        const address = email.replace(/^mailto:/i, "").trim()
        if (/^[^@\s]+@[^@\s]+$/.test(address))
          add("email", address.toLowerCase())
      }
      for (const phone of phones) {
        const number = phone.replace(/^tel:/i, "").replace(/[\s().-]/g, "")
        if (/^\+?\d{7,}$/.test(number)) add("phone", number)
      }
    })
    const shared = [...groups.values()].filter((g) => g.ids.length > 1)
    return {
      cards,
      groups: shared,
      matches: new Set(shared.flatMap((g) => g.ids)).size,
    }
  } catch (error) {
    return error instanceof RangeError && error.message === "too many cards"
      ? "large"
      : "invalid"
  }
}

export function exportBook(book: Book, excluded: ReadonlySet<number>) {
  return new Blob(
    book.cards.filter((_, id) => !excluded.has(id)).map((c) => c.bytes),
    { type: "text/vcard" }
  )
}
