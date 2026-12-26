import {
  parsePhoneNumberWithError,
  validatePhoneNumberLength,
  type CountryCode,
} from "libphonenumber-js/max"

const errors = {
  INVALID_COUNTRY: "country",
  NOT_A_NUMBER: "syntax",
  TOO_SHORT: "short",
  TOO_LONG: "long",
  INVALID_LENGTH: "length",
} as const

export function checkPhone(value: string, region?: CountryCode) {
  const text = value.trim()
  if (!text) return {}
  if (text.length > 250) return { error: "long" } as const
  const normalized = text
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (c) => String(c.charCodeAt(0) % 16))
    .replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966))
    .replace(/[\u200e\u200f\u061c]/g, "")
    .replace(/^tel:/i, "")
    .replace(/^＋/, "+")
  // Only explicit extensions belong to the link. A second number after a
  // comma must not silently become an extension or part of the main number.
  const extension = /(?:ext\.?|x|;ext=)[ \t]*(\d{1,20})$/i.exec(normalized)
  const base = normalized.slice(0, extension?.index).trim()
  if (!/^\+?[\d\p{Zs}().‐‑-]+$/u.test(base)) return { error: "syntax" } as const
  if (!region && !base.startsWith("+")) return { error: "missing" } as const
  const options = { defaultCountry: region, extract: false }
  const issue = validatePhoneNumberLength(base, options)
  if (issue) return { error: errors[issue] }
  const phone = parsePhoneNumberWithError(base, options)
  if (!phone.isValid()) return { error: "pattern" } as const
  // International input must not become valid by silently dropping digits
  // such as an extra trunk prefix or duplicated calling code.
  if (base.startsWith("+") && base.replace(/[^+0-9]/g, "") !== phone.number)
    return { error: "long" } as const
  const ext = extension?.[1]
  return {
    result: {
      country: phone.country,
      prefix: "+" + phone.countryCallingCode,
      international: phone.formatInternational(),
      national: phone.formatNational(),
      e164: phone.number.length <= 16 ? phone.number : undefined,
      extension: ext,
      link: phone.getURI() + (ext ? ";ext=" + ext : ""),
    },
  }
}
