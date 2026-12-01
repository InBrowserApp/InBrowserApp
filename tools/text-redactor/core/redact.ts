import { isIP } from "is-ip"
import { findPhoneNumbersInText } from "libphonenumber-js/min"

export const informationTypes = ["email", "phone", "ip", "card"] as const
export type InformationType = (typeof informationTypes)[number]
type RedactionKind = InformationType | "custom"

type Range = { start: number; end: number; kind: RedactionKind }
type Tokens = Readonly<Record<RedactionKind, string>>

const emailPattern =
  /(?<![\p{L}\p{N}._%+@-])[\p{L}\p{N}._%+-]+@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+[\p{L}]{2,63}(?![\p{L}\p{N}_@-]|\.[\p{L}\p{N}])/gu
const ipv4Pattern =
  /(?<![\p{L}\p{N}_.])(?:\d{1,3}\.){3}\d{1,3}(?![\p{L}\p{N}_]|\.\d)/gu
const ipv6Candidate = /(?<![\p{L}\p{N}_.:])[0-9a-f:][0-9a-f:.]*(?:%[\w.-]+)?/giu
const cardPattern =
  /(?<![\p{L}\p{N}]|\d[ -])[1-9](?:[ -]?\d){12,18}(?![ -]?\d|[\p{L}\p{N}])/gu

function validCard(value: string) {
  const digits = value.replace(/[ -]/g, "")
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
    if (isIP(match[0])) {
      ranges.push({
        start: match.index,
        end: match.index + match[0].length,
        kind: "ip",
      })
    }
  }
  for (const match of text.matchAll(ipv6Candidate)) {
    const value = match[0].replace(/\.+$/, "")
    const next = text.slice(match.index + match[0].length)
    if (
      value.includes(":") &&
      !/^[\p{L}\p{N}_]/u.test(next) &&
      isIP(value.split("%", 1)[0]!)
    ) {
      ranges.push({
        start: match.index,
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
    findPhoneNumbersInText(text).map(({ startsAt, endsAt }) => ({
      start: startsAt,
      end: endsAt,
      kind: "phone",
    })),
  ip: findIPs,
  card: (text) =>
    Array.from(text.matchAll(cardPattern))
      .filter((match) => validCard(match[0]))
      .map((match) => ({
        start: match.index,
        end: match.index + match[0].length,
        kind: "card",
      })),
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
