import { FRAME_RATES, framesToTimecode } from "@workspace/timecode"
import type { FrameRate } from "@workspace/timecode"

export type Time = { numerator: bigint; denominator: bigint }
export const zero: Time = { numerator: 0n, denominator: 1n }

function simplify(numerator: bigint, denominator: bigint): Time {
  let a = numerator < 0n ? -numerator : numerator
  let b = denominator
  while (b !== 0n) [a, b] = [b, a % b]
  return { numerator: numerator / a, denominator: denominator / a }
}

export function parseTime(value: string): Time | undefined {
  const parts = /^(-?\d{1,19})(?:\/(\d{1,10}))?s$/.exec(value)
  if (!parts) return undefined
  const denominator = BigInt(parts[2] ?? "1")
  return denominator > 0n ? simplify(BigInt(parts[1]!), denominator) : undefined
}

export function add(a: Time, b: Time, direction = 1n) {
  return simplify(
    a.numerator * b.denominator + direction * b.numerator * a.denominator,
    a.denominator * b.denominator
  )
}

export function seconds({ numerator, denominator }: Time) {
  return Number(numerator) / Number(denominator)
}

export function exact({ numerator, denominator }: Time) {
  return denominator === 1n ? String(numerator) : numerator + "/" + denominator
}

function perSecond(rate: FrameRate) {
  return rate.fps.includes(".")
    ? { numerator: BigInt(rate.nominal) * 1000n, denominator: 1001n }
    : { numerator: BigInt(rate.nominal), denominator: 1n }
}

export function matchingRate(duration: Time | undefined, drop: boolean) {
  if (!duration) return undefined
  return FRAME_RATES.find((rate) => {
    if (Boolean(rate.drop) !== drop) return false
    const fps = perSecond(rate)
    return (
      fps.numerator * duration.numerator ===
      fps.denominator * duration.denominator
    )
  })
}

export function displayTime(time: Time, rate: FrameRate | undefined) {
  if (rate && time.numerator >= 0n) {
    const fps = perSecond(rate)
    const numerator = time.numerator * fps.numerator
    const denominator = time.denominator * fps.denominator
    const frames = Number(numerator / denominator)
    if (numerator % denominator === 0n && Number.isSafeInteger(frames))
      return framesToTimecode(frames, rate)
  }
  return exact(time) + "s"
}
