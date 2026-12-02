import { find, read } from "cfb"

const signature = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]

/** Check the legacy PowerPoint container before loading the office engine. */
function readLegacyPresentation(input: ArrayBuffer) {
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

type Record = {
  type: number
  instance: number
  container: boolean
  bytes: Uint8Array
  end: number
}
function invalid(): never {
  throw new Error("invalid")
}
function uint(bytes: Uint8Array, offset: number) {
  if (offset + 4 > bytes.length) invalid()
  return new DataView(bytes.buffer, bytes.byteOffset + offset, 4).getUint32(
    0,
    true
  )
}
function record(bytes: Uint8Array, offset: number): Record {
  const header = uint(bytes, offset)
  const end = offset + 8 + uint(bytes, offset + 4)
  if (end > bytes.length) invalid()
  return {
    type: header >>> 16,
    instance: (header & 0xffff) >>> 4,
    container: (header & 15) === 15,
    bytes: bytes.subarray(offset + 8, end),
    end,
  }
}
function children(bytes: Uint8Array) {
  const result: Record[] = []
  for (let offset = 0; offset < bytes.length;) {
    const next = record(bytes, offset)
    result.push(next)
    offset = next.end
  }
  return result
}
function descend(records: Record[]) {
  const result: Record[] = []
  const pending = [...records]
  while (pending.length) {
    const next = pending.pop()!
    result.push(next)
    if (next.container) pending.push(...children(next.bytes))
  }
  return result
}

// Follow the current persist directory, not deleted slides from earlier saves.
// MS-PPT 2.3.3–2.3.5, 2.4.14; MS-ODRAW 2.2.32 and 2.3.23.5.
export function inspectLegacyPresentation(
  input: ArrayBuffer,
  { includeNotes = false }: { includeNotes?: boolean } = {}
) {
  const { document, user, pictures } = readLegacyPresentation(input)
  const lastList = includeNotes ? 2 : 1
  const offsets = new Map<number, number>()
  const seen = new Set<number>()
  let editOffset = uint(user, 16)
  let documentId: number | undefined
  while (true) {
    if (seen.has(editOffset)) invalid()
    seen.add(editOffset)
    const edit = record(document, editOffset)
    if (edit.type !== 4085) invalid()
    documentId ??= uint(edit.bytes, 16)
    const directory = record(document, uint(edit.bytes, 12))
    if (directory.type !== 6002) throw new Error("unsupported")
    for (let offset = 0; offset < directory.bytes.length;) {
      const header = uint(directory.bytes, offset)
      const start = header & 0xfffff
      const count = header >>> 20
      offset += 4
      for (let index = 0; index < count; index++, offset += 4) {
        const location = uint(directory.bytes, offset)
        if (!offsets.has(start + index)) offsets.set(start + index, location)
      }
    }
    editOffset = uint(edit.bytes, 8)
    if (!editOffset) break
  }
  const persisted = (id: number) => {
    const offset = offsets.get(id)
    if (offset === undefined) invalid()
    return record(document, offset)
  }
  const root = persisted(documentId)
  if (root.type !== 1000 || !root.container) invalid()
  const live = [root]
  let pages = 0
  for (const list of children(root.bytes)) {
    if (list.type !== 4080 || list.instance > lastList) continue
    for (const entry of children(list.bytes)) {
      if (entry.type !== 1011) continue
      live.push(persisted(uint(entry.bytes, 0)))
      if (list.instance === 0) pages++
    }
  }
  if (!pages) invalid()
  const records = descend(live)
  const store = records.find((entry) => entry.type === 0xf001)
  const blips = store ? children(store.bytes) : []
  const required = new Set<number>()
  for (const entry of records) {
    if (![0xf00b, 0xf121, 0xf122].includes(entry.type)) continue
    for (let index = 0; index < entry.instance; index++) {
      const offset = index * 6
      const property = uint(entry.bytes, offset) & 0xffff
      const value = uint(entry.bytes, offset + 2)
      if ((property & 0xc000) === 0x4000 && value) required.add(value)
    }
  }
  const images: Array<{ type: number; bytes: Uint8Array }> = []
  for (const index of required) {
    const entry = blips[index - 1]
    if (!entry || entry.type !== 0xf007 || entry.bytes.length < 36)
      throw new Error("unsupported")
    const embedded = 36 + entry.bytes[33]!
    const size = uint(entry.bytes, 20)
    const image =
      embedded < entry.bytes.length
        ? record(entry.bytes, embedded)
        : record(pictures, uint(entry.bytes, 28))
    if (
      ![
        0xf01a, 0xf01b, 0xf01c, 0xf01d, 0xf01e, 0xf01f, 0xf029, 0xf02a,
      ].includes(image.type) ||
      image.bytes.length < 17 ||
      size !== image.bytes.length + 8
    )
      throw new Error("unsupported")
    images.push({ type: image.type, bytes: image.bytes })
  }
  return { pages, images }
}
