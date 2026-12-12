import {
  cueTimeline,
  decodeFile,
  parseSrtOrVtt,
  plainText,
  type Cue,
} from "@workspace/subtitles"

export function readCaptions(bytes: ArrayBuffer) {
  return parseSrtOrVtt(decodeFile(bytes)).map((cue) => ({
    ...cue,
    text: plainText(cue.text),
  }))
}

export function captionTrack(cues: Cue[], duration: number) {
  const visible = cues.filter((cue) => cue.start / 1000 < duration)
  const events = cueTimeline(visible)
  return {
    count: visible.length,
    first: (events[0]?.time ?? 0) / 1000,
    at(seconds: number) {
      let low = 0
      let high = events.length
      while (low < high) {
        const mid = Math.floor((low + high) / 2)
        if (events[mid]!.time / 1000 <= seconds) low = mid + 1
        else high = mid
      }
      return {
        text: events[low - 1]?.text ?? "",
        until: (events[low]?.time ?? Infinity) / 1000,
      }
    },
  }
}

export type Track = ReturnType<typeof captionTrack>

const graphemes = new Intl.Segmenter()

export function wrapCaption(text: string, fits: (line: string) => boolean) {
  const lines: string[] = []
  for (const paragraph of text.split("\n")) {
    let line = ""
    for (const word of paragraph.trim().split(/\s+/)) {
      const next = line ? line + " " + word : word
      if (fits(next)) {
        line = next
        continue
      }
      if (line) lines.push(line)
      if (fits(word)) {
        line = word
        continue
      }
      line = ""
      // CJK, emoji and long URLs can fill a line without any spaces.
      for (const { segment } of graphemes.segment(word)) {
        if (line && !fits(line + segment)) {
          lines.push(line)
          line = ""
        }
        line += segment
      }
    }
    if (line) lines.push(line)
  }
  return lines
}
