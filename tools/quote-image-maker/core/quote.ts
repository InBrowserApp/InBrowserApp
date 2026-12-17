export const formats = {
  square: [1080, 1080],
  portrait: [1080, 1350],
  story: [1080, 1920],
  landscape: [1600, 900],
} as const
export type Format = keyof typeof formats
export const themes = ["dawn", "ink", "paper"] as const
export type Theme = (typeof themes)[number]
export type Font = "serif" | "sans"
const graphemes = new Intl.Segmenter()
export function wrap(text: string, fits: (line: string) => boolean) {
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
      const chunks: string[] = []
      for (const { segment } of graphemes.segment(word)) {
        // Keep closing punctuation with the preceding grapheme.
        if (chunks.length && /^[、。，！？：；」』）】]/u.test(segment)) {
          chunks[chunks.length - 1] += segment
        } else chunks.push(segment)
      }
      for (const segment of chunks) {
        if (line && !fits(line + segment)) {
          lines.push(line)
          line = ""
        }
        line += segment
      }
    }
    lines.push(line)
  }
  return lines
}
