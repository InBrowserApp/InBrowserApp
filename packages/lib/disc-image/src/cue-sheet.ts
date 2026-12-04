import { DiscError } from "./source"

type CueMetadata = { title?: string; performer?: string }
export type CueTrack = CueMetadata & {
  number: number
  mode: string
  pregap?: number
  start?: number
  end?: number
}
type CueFile = { name: string; path: string; type: string; tracks: CueTrack[] }

export function cueNameKey(name: string) {
  return name.normalize("NFC").toLowerCase()
}

export async function readCue(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  let text: string
  try {
    text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  } catch {
    text = new TextDecoder("windows-1252").decode(bytes)
  }
  const groups: CueFile[] = []
  let group: CueFile | undefined
  let track: CueTrack | undefined

  const metadata: CueMetadata = {}

  for (const line of text.split(/\r\n?|\n/)) {
    const text = line.trim()
    const separator = text.search(/\s/)
    if (separator === -1) continue
    const command = text.slice(0, separator).toUpperCase()
    const argumentsText = text.slice(separator).trimStart()
    switch (command) {
      case "REM": {
        const match = argumentsText.match(
          /^LEAD-OUT\s+(\d+):(\d{2}):(\d{2})(?:\s+\(\*\))?$/i
        )
        if (match && track) track.end = cueFrames(match.slice(1))
        break
      }
      case "FILE": {
        group = readCueFile(argumentsText)
        groups.push(group)
        track = undefined
        break
      }
      case "TRACK": {
        const match = argumentsText.match(/^(\d{1,2})\s+(\S+)$/)
        if (!group || !match) throw new DiscError("invalidImage")
        track = { number: Number(match[1]), mode: match[2]!.toUpperCase() }
        group.tracks.push(track)
        break
      }
      case "TITLE":
      case "PERFORMER": {
        const value = unquote(argumentsText).trim()
        if (value) {
          const target = track ?? metadata
          target[command === "TITLE" ? "title" : "performer"] = value
        }
        break
      }
      case "INDEX": {
        const match = argumentsText.match(/^(\d{2})\s+(\d+):(\d{2}):(\d{2})$/)
        if (!track || !match) throw new DiscError("invalidImage")
        const time = cueFrames(match.slice(2))
        if (match[1] === "00") track.pregap = time
        if (match[1] === "01") track.start = time
        break
      }
    }
  }
  if (!groups.length) throw new DiscError("invalidImage")
  return { ...metadata, groups }
}

function readCueFile(text: string): CueFile {
  // The final word is the file type. Keep spaces inside the filename intact.
  let typeStart = text.length
  while (typeStart > 0 && !/\s/.test(text[typeStart - 1]!)) typeStart--
  const type = text.slice(typeStart).toUpperCase()
  const path = unquote(text.slice(0, typeStart).trimEnd()).replaceAll("\\", "/")
  const name = path.split("/").at(-1)
  if (!name || !/^\w+$/.test(type)) throw new DiscError("invalidImage")
  return { name, path, type, tracks: [] }
}

function unquote(text: string) {
  return text.length > 1 && text.startsWith('"') && text.endsWith('"')
    ? text.slice(1, -1)
    : text
}

function cueFrames(parts: string[]) {
  const [minutes, seconds, frames] = parts.map(Number)
  const time = (minutes! * 60 + seconds!) * 75 + frames!
  if (seconds! >= 60 || frames! >= 75 || !Number.isSafeInteger(time)) {
    throw new DiscError("invalidImage")
  }
  return time
}
