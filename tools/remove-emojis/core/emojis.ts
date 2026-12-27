// A text-style pictograph can be part of a joined emoji even without VS16.
const pictograph =
  /\p{Extended_Pictographic}(?!\uFE0E)\uFE0F?\p{Emoji_Modifier}?/u.source
const joined = pictograph + "(?:\\u200D" + pictograph + ")+"
const flag = /🏴[\u{E0020}-\u{E007E}]+\u{E007F}/u.source
const keycap = /[#*0-9]\uFE0F?\u20E3/u.source
const symbol =
  /\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})|\p{Emoji_Presentation}(?!\uFE0E)/u
    .source
// Keep an explicitly text-style final symbol, without its preceding joiner.
const beforeText = /(?:\u200D(?=\p{Extended_Pictographic}\uFE0E))?/u.source
const runs = new RegExp(
  "(?:" + [joined, flag, keycap, symbol].join("|") + ")+" + beforeText,
  "gu"
)

export function removeEmojis(text: string, space = false) {
  if (!space) return text.replace(runs, "")
  let end = 0
  return text.replace(runs, (run: string, start: number) => {
    // Only scan the intervening text. Marks belong to their base character.
    const before = text.slice(end, start)
    end = start + run.length
    return /[\p{L}\p{N}]\p{M}*$/u.test(before) &&
      /^[\p{L}\p{N}]/u.test(text.slice(end, end + 2))
      ? " "
      : ""
  })
}
