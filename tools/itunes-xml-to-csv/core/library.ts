import { SaxesParser } from "saxes"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters, previewCell } from "@workspace/record-csv/preview"

const columns = [
  "Name",
  "Artist",
  "Album",
  "Play Count",
  "Album Artist",
  "Composer",
  "Genre",
  "Year",
  "Disc Number",
  "Track Number",
  "Total Time",
  "Rating",
  "Skip Count",
  "Date Added",
  "Play Date UTC",
  "Kind",
  "Track ID",
  "Persistent ID",
]
const header = columns
  .map((key) => (key === "Total Time" ? "Duration (ms)" : key))
  .join(",")
const encoder = new TextEncoder()
const prefix = encoder.encode("\uFEFF" + header + "\r\n")
const maxBytes = 128 * 1024 ** 2
type Track = { line: Uint8Array; preview: string[] }
type Playlist = { name: string; ids: string[] }
type Group = {
  name: string
  total: number
  missing: number
  preview: string[][]
  file: Blob
}
export type Result =
  | { groups: Group[] }
  | { error: "invalid" | "empty" | "large" | "error" }

function check(condition: unknown): asserts condition {
  if (!condition) throw Error("Invalid library")
}

function limit(count: number, max: number) {
  if (count > max) throw RangeError()
}

// Read only the dictionaries used by Tracks and Playlists. Discard unrelated
// metadata and binary smart-playlist rules while streaming the XML.
async function read(file: File) {
  const tracks = new Map<string, Track>()
  const lists: Playlist[] = []
  const parser = new SaxesParser()
  const stack: { tag: string; key?: string; role?: string }[] = []
  const fields = new Map<string, string>()
  let playlist: Playlist
  let root = false
  let found = false
  let text = ""
  let refs = 0
  let itemId = ""
  parser.on("doctype", (d) => check(/^\s*plist\b/.test(d) && !d.includes("[")))
  parser.on("opentag", ({ name: tag }) => {
    const parent = stack.at(-1)
    const key = parent?.key
    let role: string | undefined
    if (!parent) check(tag === "plist")
    else if (parent.tag === "plist") {
      check(tag === "dict" && !root)
      root = true
      role = "root"
    } else if (tag === "key") {
      check(parent.tag === "dict" && key === undefined)
    } else {
      check(
        parent.tag === "array" || (parent.tag === "dict" && key !== undefined)
      )
      if (parent.role === "root" && key === "Tracks") {
        check(tag === "dict" && !found)
        found = true
        role = "tracks"
      } else if (parent.role === "tracks") {
        check(tag === "dict" && /^\d+$/.test(key!))
        fields.clear()
        role = "track"
      } else if (parent.role === "root" && key === "Playlists") {
        check(tag === "array")
        role = "lists"
      } else if (parent.role === "lists") {
        check(tag === "dict")
        playlist = { name: "", ids: [] }
        role = "list"
      } else if (parent.role === "list" && key === "Playlist Items") {
        check(tag === "array")
        role = "items"
      } else if (parent.role === "items") {
        check(tag === "dict")
        role = "item"
        itemId = ""
      }
    }
    check(stack.length < 32)
    stack.push({ tag, role })
    text = ""
  })
  const append = (s: string) => {
    const tag = stack.at(-1)?.tag
    if (tag === "dict" || tag === "array" || tag === "plist") check(!s.trim())
    else text += s
  }
  parser.on("text", append)
  parser.on("cdata", append)
  parser.on("closetag", () => {
    const { tag, key, role } = stack.pop()!
    const parent = stack.at(-1)
    check(key === undefined)
    if (tag === "key") {
      parent!.key = text
    } else if (parent) {
      const field = parent.key!
      if (role === "item") {
        limit(++refs, 2000000)
        playlist.ids.push(itemId)
      } else if (role === "track") {
        check(!tracks.has(field) && fields.get("Track ID") === field)
        limit(tracks.size + 1, 250000)
        const row = columns.map((c) => fields.get(c) ?? "")
        const line = writeCsv(
          row.map(guardCsvDelimiters),
          [],
          /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-\t\r\n＝＋－＠]/u
        )
        tracks.set(field, {
          line: encoder.encode(line),
          preview: row.slice(0, 4).map(previewCell),
        })
      } else if (role === "list" && playlist.ids.length) {
        limit(lists.length + 1, 5000)
        lists.push(playlist)
      } else if (parent.role === "track" && columns.includes(field)) {
        check(
          ["string", "integer", "date", "real"].includes(tag) &&
            !fields.has(field)
        )
        fields.set(field, text)
      } else if (parent.role === "list" && field === "Name") {
        playlist.name = previewCell(text)
      } else if (parent.role === "item" && field === "Track ID") {
        check(!itemId && /^\d+$/.test(text))
        itemId = text
      }
      parent.key = undefined
    }
    text = ""
  })
  const decoder = new TextDecoder("utf-8", { fatal: true })
  const step = 256 * 1024
  for (let offset = 0; offset < file.size; offset += step) {
    parser.write(
      decoder.decode(await file.slice(offset, offset + step).arrayBuffer(), {
        stream: true,
      })
    )
  }
  parser.write(decoder.decode()).close()
  check(found)
  return { tracks, lists }
}

export async function convert(file: File): Promise<Result> {
  if (file.size > maxBytes) return { error: "large" }
  try {
    const { tracks, lists } = await read(file)
    if (!tracks.size) return { error: "empty" }
    // Bound the expanded output too. A playlist can repeat a long track many times.
    let expanded = 0
    function group(name: string, ids: Iterable<string>): Group {
      let missing = 0
      const preview: string[][] = []
      const lines: Uint8Array[] = []
      let size = prefix.length
      for (const id of ids) {
        const track = tracks.get(id)
        if (!track) {
          missing++
          continue
        }
        size += track.line.byteLength
        if (preview.length < 10) preview.push(track.preview)
        lines.push(track.line)
      }
      expanded += size
      limit(expanded, maxBytes)
      const bytes = new Uint8Array(size)
      bytes.set(prefix)
      let offset = prefix.length
      for (const line of lines) {
        bytes.set(line, offset)
        offset += line.byteLength
      }
      return {
        name,
        missing,
        preview,
        total: lines.length,
        file: new Blob([bytes], {
          type: "text/csv;charset=utf-8",
        }),
      }
    }
    return {
      groups: [
        group("", tracks.keys()),
        ...lists.map((l) => group(l.name, l.ids)),
      ],
    }
  } catch (e) {
    if (e instanceof DOMException) return { error: "error" }
    return { error: e instanceof RangeError ? "large" : "invalid" }
  }
}
