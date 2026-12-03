import type { Segment } from "@workspace/local-speech/transcript"
import { decodeEntities } from "@workspace/subtitles"

const paragraphGap = 1500
const sentenceEnd = /[.!?…。！？؟।][\p{Pe}\p{Pf}"']*$/u
const compactScript =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u
const compactPunctuation = /[。、，！？；：]/u
const attachedPunctuation = /^[,.;:!?%。、，！？；：…،؛؟۔।॥\p{Pe}\p{Pf}]/u

function joinText(left: string, right: string) {
  if (!left) return right
  const last = /.$/u.exec(left)?.[0] ?? ""
  const first = /^./u.exec(right)?.[0] ?? ""
  const compact =
    (compactScript.test(last) || compactPunctuation.test(last)) &&
    compactScript.test(first)
  return left + (compact || attachedPunctuation.test(right) ? "" : " ") + right
}

function cueText(text: string) {
  return decodeEntities(
    text
      .replace(/<br\s*\/?\s*>/gi, "\n")
      .replace(/<\/?(?:b|i|u|font)(?:\s[^<>]*)?>/gi, "")
      .replace(/\{\\an[1-9]\}/g, "")
  )
    .split(/\r?\n/u)
    .map((line) => line.replace(/\s+/gu, " ").trim())
    .filter(Boolean)
    .reduce(joinText, "")
}

export function transcriptFile(cues: readonly Segment[]) {
  const paragraphs: { text: string; end?: number }[] = []
  let previousStart = -Infinity
  const ordered = cues
    .map((cue) => {
      const start =
        Number.isSafeInteger(cue.start) && cue.start >= 0
          ? cue.start
          : undefined
      const end =
        start !== undefined && Number.isSafeInteger(cue.end) && cue.end > start
          ? cue.end
          : undefined
      // A cue without a start stays beside the preceding timed cue in the editor.
      previousStart = start ?? previousStart
      return { text: cue.text, start, end, order: previousStart }
    })
    .sort((a, b) => (a.order === b.order ? 0 : a.order - b.order))

  for (const { text: raw, start, end } of ordered) {
    const text = cueText(raw)
    if (!text) continue

    const previous = paragraphs.at(-1)
    if (
      !previous ||
      start === undefined ||
      previous.end === undefined ||
      start - previous.end >= paragraphGap ||
      previous.text.length >= 640 ||
      (previous.text.length >= 320 && sentenceEnd.test(previous.text))
    ) {
      paragraphs.push({ text, end })
    } else {
      previous.text = joinText(previous.text, text)
      if (end !== undefined) previous.end = Math.max(previous.end, end)
    }
  }

  return paragraphs.length
    ? paragraphs.map(({ text }) => text).join("\n\n") + "\n"
    : ""
}
