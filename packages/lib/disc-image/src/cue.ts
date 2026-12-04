import {
  cookedSector,
  inferLayouts,
  mode1Raw,
  mode2Raw,
  mode2StripSync,
  trackSource,
} from "./cd-track"
import { cueNameKey, readCue } from "./cue-sheet"
import { isoOutput } from "./iso-output"
import { blobSource, DiscError } from "./source"
import { openDiscVolume, volumeIfReadable } from "./volume"

import type { CueTrack } from "./cue-sheet"
import type { SectorLayout } from "./cd-track"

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
  const { groups: cue } = await readCue(descriptor)
  const available = new Map<string, File[]>()
  for (const file of files) {
    const key = cueNameKey(file.name)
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
    const key = cueNameKey(name)
    const fullPath = cueNameKey(path)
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
    trackSources(available.get(cueNameKey(name))![0]!, tracks, verifySectors)
  )
  return {
    sources,
    hasOtherTracks: cue.reduce((sum, { tracks }) => sum + tracks.length, 0) > 1,
  }
}

function trackSources(file: File, tracks: CueTrack[], verifySectors: boolean) {
  const image = blobSource(file)
  return cueTrackRanges(file, tracks).flatMap(({ track, offset, length }) => {
    const layout = layouts.get(track.mode)
    if (!layout || !length) return []
    return [
      {
        source: trackSource(
          image,
          offset,
          length / layout.stride,
          layout,
          verifySectors
        ),
        raw: layout.stride !== 2048,
      },
    ]
  })
}

export function cueTrackRanges(file: Blob, tracks: CueTrack[]) {
  const indexes = tracks.map((track) => {
    const stride =
      layouts.get(track.mode)?.stride ?? nonDataStrides.get(track.mode)
    const index = track.pregap ?? track.start
    if (
      !stride ||
      index === undefined ||
      track.start === undefined ||
      track.start < index
    ) {
      throw new DiscError("invalidImage")
    }
    return { track, stride, index, start: track.start }
  })
  let startByte = (indexes[0]?.index ?? 0) * (indexes[0]?.stride ?? 0)
  return indexes.map(({ track, stride, index, start }, position) => {
    const next = indexes[position + 1]
    const endByte = next ? startByte + (next.index - index) * stride : file.size
    const offset = startByte + (start - index) * stride
    const end =
      track.end === undefined
        ? endByte
        : startByte + (track.end - index) * stride
    const length = end - offset
    if (length < 0 || endByte > file.size || end > endByte || length % stride) {
      throw new DiscError("invalidImage")
    }
    startByte = endByte
    return { track, offset, length }
  })
}
