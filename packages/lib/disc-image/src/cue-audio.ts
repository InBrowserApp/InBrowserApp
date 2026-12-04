import { cueTrackRanges, MissingCueFiles } from "./cue"
import { cueNameKey, readCue } from "./cue-sheet"
import { DiscError } from "./source"

const sampleRate = 44_100
const bytesPerSampleFrame = 4

export async function openCueAudio(files: File[], cue: File) {
  const { groups, title, performer } = await readCue(cue)
  const audioGroups = groups.filter(({ tracks }) =>
    tracks.some(({ mode }) => mode === "AUDIO")
  )
  if (!audioGroups.length) return { kind: "noAudio" } as const
  if (audioGroups.some(({ type }) => type !== "BINARY")) {
    return { kind: "unsupportedAudio" } as const
  }

  const missing = new Set<string>()
  const assigned = new Map<File, string>()
  const matched = audioGroups.flatMap((group) => {
    const matches = files.filter(
      (file) => cueNameKey(file.name) === cueNameKey(group.name)
    )
    const [file] = matches
    if (!file) {
      missing.add(group.name)
      return []
    }
    const path = cueNameKey(group.path)
    const previous = assigned.get(file)
    if (matches.length > 1 || (previous && previous !== path)) {
      throw new DiscError("invalidImage")
    }
    assigned.set(file, path)
    return [{ file, tracks: group.tracks }]
  })
  if (missing.size) throw new MissingCueFiles([...missing])

  const tracks = matched.flatMap(({ file, tracks }) =>
    cueTrackRanges(file, tracks).flatMap(({ track, offset, length }) => {
      if (track.mode !== "AUDIO") return []
      if (!length) throw new DiscError("invalidImage")
      return [
        {
          number: track.number,
          title: track.title,
          performer: track.performer,
          duration: length / (sampleRate * bytesPerSampleFrame),
          wave: () => pcmWave(file.slice(offset, offset + length)),
        },
      ]
    })
  )
  return { kind: "ready", title, performer, tracks } as const
}

function pcmWave(pcm: Blob) {
  const header = new DataView(new ArrayBuffer(44))
  // CD audio in a BINARY file already matches stereo 16-bit little-endian PCM.
  header.setUint32(0, 0x52494646) // RIFF
  header.setUint32(4, 36 + pcm.size, true)
  header.setUint32(8, 0x57415645) // WAVE
  header.setUint32(12, 0x666d7420) // fmt
  header.setUint32(16, 16, true)
  header.setUint16(20, 1, true)
  header.setUint16(22, 2, true)
  header.setUint32(24, sampleRate, true)
  header.setUint32(28, sampleRate * bytesPerSampleFrame, true)
  header.setUint16(32, bytesPerSampleFrame, true)
  header.setUint16(34, 16, true)
  header.setUint32(36, 0x64617461) // data
  header.setUint32(40, pcm.size, true)
  return new Blob([header.buffer, pcm], { type: "audio/wav" })
}
