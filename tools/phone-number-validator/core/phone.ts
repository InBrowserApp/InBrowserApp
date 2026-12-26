import {
  Metadata,
  parseDigits,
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

// A region can support several international access codes, including
// carrier-specific ones. Formatting the number would return only one.
function matchesIDD(
  digits: string,
  international: string,
  region: CountryCode
) {
  if (!digits.endsWith(international)) return false
  const metadata = new Metadata()
  metadata.selectNumberingPlan(region)
  const prefix = digits.slice(0, -international.length)
  return new RegExp("^(?:" + metadata.numberingPlan!.IDDPrefix() + ")$").test(
    prefix
  )
}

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
  // Parsing may discard a repeated trunk prefix. Check the input against
  // the actual national, international and regional dialing forms.
  const digits = parseDigits(base)
  const national = phone.isNonGeographic() ? undefined : phone.formatNational()
  const international = phone.number.slice(1)
  if (digits !== international) {
    if (!region || base.startsWith("+")) return { error: "long" } as const
    const carrierNumber =
      phone.carrierCode && phone.carrierCode + phone.nationalNumber
    const domestic =
      digits === phone.nationalNumber ||
      (national && digits === parseDigits(national)) ||
      (carrierNumber &&
        region === phone.country &&
        [carrierNumber, "0" + carrierNumber].includes(digits))
    if (!domestic && !matchesIDD(digits, international, region))
      return { error: "long" } as const
  }
  const ext = extension?.[1]
  return {
    result: {
      country: phone.country,
      prefix: "+" + phone.countryCallingCode,
      international: phone.formatInternational(),
      national,
      e164: phone.number.length <= 16 ? phone.number : undefined,
      extension: ext,
      link: phone.getURI() + (ext ? ";ext=" + ext : ""),
    },
  }
}
