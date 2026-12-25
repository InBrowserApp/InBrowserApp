// GSM 03.38 default alphabet (excluding the escape control) and extension table.
const basic = /[\n\r -Z_a-z¡£¤¥§¿ÄÅÆÇÉÑÖØÜßàäåæèéìñòöøùüΓΔΘΛΞΠΣΦΨΩ]/
const extended = "\f[\\]^{|}~€"

export function countSms(text: string) {
  const unicodeChars = new Set<string>()
  const extensions = new Set<string>()
  let characters = 0
  let septets = 0
  for (const char of text) {
    characters++
    if (basic.test(char)) septets++
    else if (extended.includes(char)) {
      septets += 2
      if (extensions.size < 6) extensions.add(char)
    } else if (unicodeChars.size < 6) unicodeChars.add(char)
  }
  const unicode = unicodeChars.size > 0
  const length = unicode ? text.length : septets
  const [single, multipart] = unicode
    ? ([70, 67] as const)
    : ([160, 153] as const)
  const capacity = length <= single ? single : multipart
  let segments = text ? 1 : 0
  let remaining = capacity - length
  if (length > single) {
    // An escape pair or surrogate pair may leave a spare unit at a boundary.
    remaining = capacity
    for (const char of text) {
      const size = unicode ? char.length : extended.includes(char) ? 2 : 1
      if (size > remaining) {
        segments++
        remaining = capacity
      }
      remaining -= size
    }
  }
  return {
    characters,
    segments,
    unicode,
    length,
    remaining,
    capacity,
    special: [...(unicode ? unicodeChars : extensions)],
  }
}
