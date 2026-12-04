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
    const leadOut = line
      .trim()
      .match(/^REM\s+LEAD-OUT\s+(\d+):(\d{2}):(\d{2})(?:\s+\(\*\))?$/i)
    if (leadOut && track) {
      track.end = cueFrames(leadOut.slice(1))
      continue
    }
    const parts = line
      .trim()
      .match(/^(FILE|TRACK|INDEX|TITLE|PERFORMER)\s+(.+)$/i)
    if (!parts) continue
    const command = parts[1]!.toUpperCase()
    const argumentsText = parts[2]!
    switch (command) {
      case "FILE": {
        const match = argumentsText.match(/^(?:"([^"]+)"|(.+?))\s+(\w+)\s*$/)
        const path = (match?.[1] ?? match?.[2])?.replace(/\\/g, "/")
        const name = path?.split("/").at(-1)
        if (!path || !name || !match?.[3]) throw new DiscError("invalidImage")
        group = { name, path, type: match[3].toUpperCase(), tracks: [] }
        groups.push(group)
        track = undefined
        break
      }
      case "TRACK": {
        const match = argumentsText.match(/^(\d{1,2})\s+(\S+)\s*$/)
        if (!group || !match?.[1]) throw new DiscError("invalidImage")
        track = { number: Number(match[1]), mode: match[2]!.toUpperCase() }
        group.tracks.push(track)
        break
      }
      case "TITLE":
      case "PERFORMER": {
        const value = argumentsText
          .trim()
          .replace(/^"(.*)"$/, "$1")
          .trim()
        if (value) {
          const target = track ?? metadata
          target[command === "TITLE" ? "title" : "performer"] = value
        }
        break
      }
      case "INDEX": {
        const match = argumentsText.match(
          /^(\d{2})\s+(\d+):(\d{2}):(\d{2})\s*$/
        )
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

function cueFrames(parts: string[]) {
  const [minutes, seconds, frames] = parts.map(Number)
  const time = (minutes! * 60 + seconds!) * 75 + frames!
  if (seconds! >= 60 || frames! >= 75 || !Number.isSafeInteger(time)) {
    throw new DiscError("invalidImage")
  }
  return time
}
