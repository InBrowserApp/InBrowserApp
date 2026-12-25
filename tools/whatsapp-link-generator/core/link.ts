import { parsePhoneNumberFromString } from "libphonenumber-js/min"

export function chatLink(raw: string, message: string) {
  const compact = raw
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (c) => String(c.charCodeAt(0) % 16))
    .replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966))
    .replace(/[\s().\u2010\u2011-]/g, "")
    // RTL text can wrap copied numbers in direction marks. Keep overrides invalid.
    .replace(
      /^[\u061c\u200e\u200f\u202a\u2066]|[\u061c\u200e\u200f\u202c\u2069]$/g,
      ""
    )
    .replace(/^＋/, "+")
    .replace(/^00/, "+")
  if (!/^\+[1-9]\d{1,14}$/.test(compact)) return null
  const destination = parsePhoneNumberFromString(compact, { extract: false })
  // Do not silently rewrite digits, for example by dropping a national prefix.
  if (!destination?.isPossible() || destination.number !== compact) return null
  const base = "https://wa.me/" + compact.slice(1)
  const link = message.trim()
    ? base + "?text=" + encodeURIComponent(message.replace(/\p{Cs}/gu, "�"))
    : base
  return { number: destination.formatInternational(), link }
}
