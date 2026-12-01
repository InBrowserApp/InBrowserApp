import ipRegex from "ip-regex"
import { findPhoneNumbersInText } from "libphonenumber-js/min"

export const informationTypes = ["email", "phone", "ip", "card"] as const
export type InformationType = (typeof informationTypes)[number]
type RedactionKind = InformationType | "custom"

type Range = { start: number; end: number; kind: RedactionKind }
type Tokens = Readonly<Record<RedactionKind, string>>

const emailPattern =
  /(?<![\p{L}\p{M}\p{N}._%+!@-])[\p{L}\p{M}\p{N}_%+!-][\p{L}\p{M}\p{N}._%+!'’-]*@(?:[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?\.)+(?:xn--[a-z\d-]{0,58}[a-z\d]|[\p{L}\p{M}]{2,63})(?![\p{L}\p{M}\p{N}_@-]|\.[\p{L}\p{N}])/giu
const ipv4Pattern =
  /(?<![\p{L}\p{N}_.])(?:\d{1,3}\.){3}\d{1,3}(?![\p{L}\p{N}_]|\.\d)/gu
const ipv6Candidate =
  /(?<![\p{L}\p{N}_.:])([\p{L}_][\p{L}\p{N}_-]*:)?[0-9a-f:][0-9a-f:.]*(?:%[\w.-]+)?/giu
const ipv4Exact = ipRegex.v4({ exact: true })
const ipv6Exact = ipRegex.v6({ exact: true })
const compactCard = /(?<![\p{L}\p{N}])[1-9]\d{12,18}(?![\p{L}\p{N}])/gu
const cardSpace = "[ \\u00a0\\u202f-]+"
// Common group widths after the first four digits. Keep following expiry dates separate.
const cardGroups = [
  [4, 4, 4, 3],
  [4, 4, 4],
  [6, 5],
  [6, 4],
  [4, 5],
  [4, 4, 1],
]
const groupedCards = cardGroups.map((widths) => {
  const tail = widths.map((width) => `${cardSpace}\\d{${width}}`).join("")
  return new RegExp(
    `(?<![\\p{L}\\p{N}])[1-9]\\d{3}${tail}(?![\\p{L}\\p{N}])`,
    "gu"
  )
})

function validCard(value: string) {
  const digits = value.replace(/\D/g, "")
  let sum = 0
  for (let index = digits.length - 1; index >= 0; index--) {
    const digit = Number(digits[index])
    const factor = (digits.length - index) % 2 ? 1 : 2
    const scaled = factor * digit
    sum += scaled > 9 ? scaled - 9 : scaled
  }
  return sum % 10 === 0
}

function findIPs(text: string): Range[] {
  const ranges: Range[] = []
  for (const match of text.matchAll(ipv4Pattern)) {
    if (ipv4Exact.test(match[0])) {
      ranges.push({
        start: match.index,
        end: match.index + match[0].length,
        kind: "ip",
      })
    }
  }
  for (const match of text.matchAll(ipv6Candidate)) {
    const value = match[0].replace(/\.+$/, "")
    const label = match[1] ?? ""
    // Hex-only first groups can be part of a bare address such as fe80::1.
    const offset = /^[a-f0-9]+:$/i.test(label) ? 0 : label.length
    const address = value.slice(offset).split("%", 1)[0]!
    const next = text.slice(match.index + match[0].length)
    if (
      address.length <= 45 &&
      !/^[\p{L}\p{N}_]/u.test(next) &&
      ipv6Exact.test(address)
    ) {
      ranges.push({
        start: match.index + offset,
        end: match.index + value.length,
        kind: "ip",
      })
    }
  }
  return ranges
}

function findCustom(text: string, values: string) {
  const ranges: Range[] = []
  const terms = new Set(
    values
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
  )
  for (const term of terms) {
    for (
      let start = text.indexOf(term);
      start !== -1;
      start = text.indexOf(term, start + 1)
    ) {
      ranges.push({ start, end: start + term.length, kind: "custom" })
    }
  }
  return ranges
}

const findRanges: Record<InformationType, (text: string) => Range[]> = {
  email: (text) =>
    Array.from(text.matchAll(emailPattern), (match) => ({
      start: match.index,
      end: match.index + match[0].length,
      kind: "email",
    })),
  phone: (text) =>
    /[+＋]/u.test(text)
      ? findPhoneNumbersInText(text).map(({ startsAt, endsAt }) => ({
          start: startsAt,
          end: endsAt,
          kind: "phone",
        }))
      : [],
  ip: findIPs,
  card: (text) =>
    [compactCard, ...groupedCards].flatMap((pattern) =>
      Array.from(text.matchAll(pattern))
        .filter((match) => validCard(match[0]))
        .map((match) => ({
          start: match.index,
          end: match.index + match[0].length,
          kind: "card",
        }))
    ),
}

export function redactText(
  text: string,
  types: readonly InformationType[],
  custom: string,
  tokens: Tokens
) {
  const ranges = types
    .flatMap((type) => findRanges[type](text))
    .concat(findCustom(text, custom))
  ranges.sort((left, right) => left.start - right.start || right.end - left.end)
  const merged: Range[] = []
  for (const range of ranges) {
    const previous = merged.at(-1)
    if (previous && range.start < previous.end) {
      // Cover every selected match, including literals that cross a pattern boundary.
      previous.end = Math.max(previous.end, range.end)
    } else {
      merged.push(range)
    }
  }

  let position = 0
  const output = merged.map(({ start, end, kind }) => {
    const prefix = text.slice(position, start)
    position = end
    return prefix + tokens[kind]
  })
  output.push(text.slice(position))
  return { text: output.join(""), count: merged.length }
}
