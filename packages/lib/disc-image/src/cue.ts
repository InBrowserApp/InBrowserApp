import {
  cookedSector,
  inferLayouts,
  mode1Raw,
  mode2Raw,
  mode2StripSync,
  trackSource,
} from "./cd-track"
import { isoOutput } from "./iso-output"
import { blobSource, DiscError } from "./source"
import { openDiscVolume, volumeIfReadable } from "./volume"

import type { SectorLayout } from "./cd-track"
import type { DiscSource } from "./source"

type CueTrack = { mode: string; pregap?: number; start?: number; end?: number }
type DataSource = { source: DiscSource; raw: boolean }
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
  const { sources } = await cueDataSources(files, cue)
  for (const { source } of sources) {
    const volume = await volumeIfReadable(() => openDiscVolume(source))
    if (volume) return volume
  }
  throw new DiscError("unsupportedFilesystem")
}

export async function prepareCueIso(files: File[], cue?: File) {
  const { sources, hasOtherTracks } = await cueDataSources(files, cue, true)
  for (const { source, raw } of sources) {
    if (!(await volumeIfReadable(() => openDiscVolume(source)))) continue
    const name = (cue?.name ?? files[0]!.name).replace(/\.(cue|bin)$/i, ".iso")
    const output = isoOutput(source, name, hasOtherTracks)
    // A readable raw XA volume can still have Form 2 sectors past its directory.
    // Only read the full candidate here if another data track could be used.
    if (cue && sources.length > 1 && raw) {
      try {
        await output.stream().pipeTo(new WritableStream())
      } catch (error) {
        if (!(error instanceof DiscError)) throw error
        continue
      }
    }
    return output
  }
  throw new DiscError("unsupportedFilesystem")
}

async function cueDataSources(
  files: File[],
  descriptor?: Blob,
  verifySectors = false
) {
  if (!descriptor) {
    const [file] = files
    if (!file) return { sources: [], hasOtherTracks: false }
    const image = blobSource(file)
    const sources = (await inferLayouts(image))
      .filter(({ stride }) => image.size % stride === 0)
      .map((layout) => ({
        source: trackSource(
          image,
          0,
          image.size / layout.stride,
          layout,
          verifySectors
        ),
        raw: layout.stride !== 2048,
      }))
    return { sources, hasOtherTracks: false }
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
  const sources = binaryData.flatMap(({ name, tracks }) =>
    trackSources(available.get(nameKey(name))![0]!, tracks, verifySectors)
  )
  return {
    sources,
    hasOtherTracks: cue.reduce((sum, { tracks }) => sum + tracks.length, 0) > 1,
  }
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
    const leadOut = line
      .trim()
      .match(/^REM\s+LEAD-OUT\s+(\d+):(\d{2}):(\d{2})(?:\s+\(\*\))?$/i)
    if (leadOut && track) {
      track.end = cueFrames(leadOut.slice(1))
      continue
    }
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
        const time = cueFrames(match.slice(2))
        if (match[1] === "00") track.pregap = time
        if (match[1] === "01") track.start = time
        break
      }
    }
  }
  if (!groups.length) throw new DiscError("invalidImage")
  return groups
}

function cueFrames(parts: string[]) {
  const [minutes, seconds, frames] = parts.map(Number)
  const time = (minutes! * 60 + seconds!) * 75 + frames!
  if (seconds! >= 60 || frames! >= 75 || !Number.isSafeInteger(time)) {
    throw new DiscError("invalidImage")
  }
  return time
}

function trackSources(file: File, tracks: CueTrack[], verifySectors: boolean) {
  const image = blobSource(file)
  const sources: DataSource[] = []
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
    return { layout, stride, index, start: track.start, end: track.end }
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
    const dataEnd =
      current.end === undefined
        ? endByte
        : startByte + (current.end - current.index) * current.stride
    const length = dataEnd - dataByte
    if (
      length < 0 ||
      endByte > image.size ||
      dataEnd > endByte ||
      length % current.stride
    )
      throw new DiscError("invalidImage")
    if (current.layout && length > 0) {
      sources.push({
        source: trackSource(
          image,
          dataByte,
          length / current.stride,
          current.layout,
          verifySectors
        ),
        raw: current.stride !== 2048,
      })
    }
    startByte = endByte
  }
  return sources
}
