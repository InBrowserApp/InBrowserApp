// A text-style pictograph can be part of a joined emoji even without VS16.
const pictograph = /\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?/u.source
const joined = pictograph + "(?:\\u200D" + pictograph + ")+"
const flag = /🏴[\u{E0020}-\u{E007E}]+\u{E007F}/u.source
const keycap = /[#*0-9]\uFE0F?\u20E3/u.source
const symbol =
  /\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})|\p{Emoji_Presentation}(?!\uFE0E)/u
    .source
const runs = new RegExp(
  "(?:" + [joined, flag, keycap, symbol].join("|") + ")+",
  "gu"
)

export function removeEmojis(text: string, space = false) {
  if (!space) return text.replace(runs, "")
  return text.replace(runs, (run: string, start: number) => {
    const end = start + run.length
    // Inspect at most one Unicode code point on either side of this run.
    return /[\p{L}\p{N}\p{M}]$/u.test(
      text.slice(Math.max(0, start - 2), start)
    ) && /^[\p{L}\p{N}]/u.test(text.slice(end, end + 2))
      ? " "
      : ""
  })
}
