import { parsePhoneNumberFromString } from "libphonenumber-js/min"

export function chatLink(raw: string, message: string) {
  const compact = raw
    .trim()
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (c) => String(c.charCodeAt(0) % 16))
    .replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966))
    .replace(/^＋/, "+")
    .replace(/[\s().\u2010\u2011-]/g, "")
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
