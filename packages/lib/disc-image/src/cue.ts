import {
  cookedSector,
  inferLayouts,
  mode1Raw,
  mode2Raw,
  mode2StripSync,
  trackSource,
} from "./cd-track"
import { blobSource, DiscError } from "./source"
import { openDiscVolume, volumeIfReadable } from "./volume"

import type { SectorLayout } from "./cd-track"
import type { DiscSource } from "./source"

type CueTrack = { mode: string; pregap?: number; start?: number }
type CueFile = { name: string; path: string; type: string; tracks: CueTrack[] }

const layouts = new Map<string, SectorLayout>([
  ["MODE1/2048", cookedSector],
  ["MODE1/2352", mode1Raw],
  ["MODE2/2048", cookedSector],
  ["MODE2/2336", mode2StripSync],
  ["MODE2/2352", mode2Raw],
  ["CDI/2336", mode2StripSync],
  ["CDI/2352", mode2Raw],
])

const nonDataStrides = new Map([
  ["AUDIO", 2352],
  ["CDG", 2448],
  ["MODE2/2324", 2324],
])

export class MissingCueFiles extends Error {
  constructor(readonly filenames: string[]) {
    super("Missing CUE companion files")
  }
}

export async function openCueImage(files: File[], cue?: Blob) {
  for (const source of await cueDataSources(files, cue)) {
    const volume = await volumeIfReadable(() => openDiscVolume(source))
    if (volume) return volume
  }
  throw new DiscError("unsupportedFilesystem")
}

async function cueDataSources(files: File[], descriptor?: Blob) {
  if (!descriptor) {
    const [file] = files
    if (!file) return []
    const image = blobSource(file)
    return (await inferLayouts(image))
      .filter(({ stride }) => image.size % stride === 0)
      .map((layout) =>
        trackSource(image, 0, image.size / layout.stride, layout)
      )
  }
  const cue = await readCue(descriptor)
  const available = new Map<string, File[]>()
  for (const file of files) {
    const key = nameKey(file.name)
    available.set(key, [...(available.get(key) ?? []), file])
  }
  const binaryData = cue.filter(
    ({ type, tracks }) =>
      (type === "BINARY" || type === "MOTOROLA") &&
      tracks.some(({ mode }) => layouts.has(mode))
  )
  const references = new Map<string, string>()
  const missing = new Set<string>()
  for (const { name, path } of binaryData) {
    const key = nameKey(name)
    const fullPath = nameKey(path)
    const previous = references.get(key)
    const fileCount = available.get(key)?.length ?? 0
    if ((previous && previous !== fullPath) || fileCount > 1) {
      throw new DiscError("invalidImage")
    }
    references.set(key, fullPath)
    if (!fileCount) missing.add(name)
  }
  if (missing.size) throw new MissingCueFiles([...missing])
  return binaryData.flatMap(({ name, tracks }) =>
    trackSources(available.get(nameKey(name))![0]!, tracks)
  )
}

function nameKey(name: string) {
  return name.normalize("NFC").toLowerCase()
}

async function readCue(blob: Blob) {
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

  for (const line of text.split(/\r\n?|\n/)) {
    const parts = line.trim().match(/^(FILE|TRACK|INDEX)\s+(.+)$/i)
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
        const match = argumentsText.match(/^\d{1,2}\s+(\S+)\s*$/)
        if (!group || !match?.[1]) throw new DiscError("invalidImage")
        track = { mode: match[1].toUpperCase() }
        group.tracks.push(track)
        break
      }
      case "INDEX": {
        const match = argumentsText.match(
          /^(\d{2})\s+(\d+):(\d{2}):(\d{2})\s*$/
        )
        if (!track || !match) throw new DiscError("invalidImage")
        const minutes = Number(match[2])
        const seconds = Number(match[3])
        const frames = Number(match[4])
        const time = (minutes * 60 + seconds) * 75 + frames
        if (seconds >= 60 || frames >= 75 || !Number.isSafeInteger(time)) {
          throw new DiscError("invalidImage")
        }
        if (match[1] === "00") track.pregap = time
        if (match[1] === "01") track.start = time
        break
      }
    }
  }
  if (!groups.length) throw new DiscError("invalidImage")
  return groups
}

function trackSources(file: File, tracks: CueTrack[]) {
  const image = blobSource(file)
  const sources: DiscSource[] = []
  const indexes = tracks.map((track) => {
    const layout = layouts.get(track.mode)
    const stride = layout?.stride ?? nonDataStrides.get(track.mode)
    const index = track.pregap ?? track.start
    if (
      !stride ||
      index === undefined ||
      track.start === undefined ||
      track.start < index
    ) {
      throw new DiscError("invalidImage")
    }
    return { layout, stride, index, start: track.start }
  })
  let startByte = indexes[0]!.index * indexes[0]!.stride
  for (let position = 0; position < indexes.length; position++) {
    const current = indexes[position]!
    const next = indexes[position + 1]
    const endByte = next
      ? startByte + (next.index - current.index) * current.stride
      : image.size
    const dataByte =
      startByte + (current.start - current.index) * current.stride
    const length = endByte - dataByte
    if (length < 0 || endByte > image.size || length % current.stride)
      throw new DiscError("invalidImage")
    if (current.layout && length > 0) {
      sources.push(
        trackSource(image, dataByte, length / current.stride, current.layout)
      )
    }
    startByte = endByte
  }
  return sources
}
