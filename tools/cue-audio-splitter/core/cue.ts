export type CueTrack = {
  number: number
  frames: number
  title?: string
  artist?: string
}

export type CueAlbum = {
  title?: string
  artist?: string
  tracks: CueTrack[]
}

type PendingTrack = Omit<CueTrack, "frames"> & { frames?: number }
type CueResult = { album: CueAlbum } | { error: "invalidCue" | "multipleFiles" }

export function parseCue(text: string): CueResult {
  const album: CueAlbum = { tracks: [] }
  let fileSeen = false
  let pending: PendingTrack | undefined
  function finishTrack() {
    if (!pending) return true
    if (pending.frames === undefined) return false
    const previous = album.tracks.at(-1)
    if (
      previous &&
      (previous.number >= pending.number || previous.frames >= pending.frames)
    )
      return false
    album.tracks.push({ ...pending, frames: pending.frames })
    return true
  }

  for (const raw of text.split(/\r\n?|\n/)) {
    const line = raw.trim()
    const [rawCommand, ...parts] = line.split(/\s+/)
    const command = rawCommand!.toUpperCase()
    const args = line.slice(command.length).trim()
    switch (command) {
      case "FILE":
        if (fileSeen) return { error: "multipleFiles" }
        if (!args) return { error: "invalidCue" }
        fileSeen = true
        break
      case "TRACK": {
        if (!fileSeen || !finishTrack()) return { error: "invalidCue" }
        const [trackNumber, mode] = parts
        if (
          !/^\d{1,2}$/.test(trackNumber ?? "") ||
          Number(trackNumber) < 1 ||
          mode?.toUpperCase() !== "AUDIO"
        )
          return { error: "invalidCue" }
        pending = { number: Number(trackNumber) }
        break
      }
      case "INDEX": {
        if (parts[0] !== "01") break
        const [, stamp] = parts
        const match = /^(\d+):(\d{2}):(\d{2})$/.exec(stamp ?? "")
        if (!pending || pending.frames !== undefined || !match) {
          return { error: "invalidCue" }
        }
        const [, minutes, seconds, frames] = match.map(Number)
        const position = (minutes! * 60 + seconds!) * 75 + frames!
        if (
          seconds! >= 60 ||
          frames! >= 75 ||
          !Number.isSafeInteger(position)
        ) {
          return { error: "invalidCue" }
        }
        pending.frames = position
        break
      }
      case "TITLE":
      case "PERFORMER":
        ;(pending ?? album)[command === "TITLE" ? "title" : "artist"] =
          args.replace(/^"(.*)"$/, "$1") || undefined
        break
    }
  }

  return finishTrack() && album.tracks.length
    ? { album }
    : { error: "invalidCue" }
}

export type TrackRange = CueTrack & { start: number; end: number }

export function trackRanges(tracks: CueTrack[], rate: number, samples: number) {
  const starts = tracks.map(({ frames }) => Math.round((frames / 75) * rate))
  if (starts.at(-1)! >= samples) return null
  return tracks.map((track, index) => ({
    ...track,
    start: index === 0 ? 0 : starts[index]!,
    end: starts[index + 1] ?? samples,
  }))
}
