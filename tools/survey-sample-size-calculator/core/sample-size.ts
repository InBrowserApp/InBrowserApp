import { parseDecimalText, parseNumber } from "@workspace/localized-number"
import { qnorm } from "lib-r-math.js"

type SurveySettings = {
  confidence: number
  margin: number
  proportion: number
  population: number | null
}

function readPercentage(raw: string, lang: string) {
  const result = parseNumber(raw, lang)
  return result.kind === "valid" && result.value > 0 && result.value < 100
    ? result.value
    : null
}

function readPopulation(raw: string, lang: string) {
  const result = parseDecimalText(raw, lang)
  if (result.kind === "empty") return null
  if (result.kind !== "valid" || !/^\+?\d+$/.test(result.value))
    return undefined
  const count = Number(result.value)
  return count > 0 && Number.isSafeInteger(count) ? count : undefined
}

function estimateSampleSize(settings: SurveySettings) {
  const { confidence, margin, proportion, population } = settings
  const spread = Math.sqrt(proportion * (100 - proportion))
  // Near zero confidence, the central normal quantile is linear in confidence.
  const relativeMargin =
    confidence < 1e-6
      ? margin / confidence / ((Math.sqrt(Math.PI / 2) / 100) * spread)
      : margin / (qnorm((100 - confidence) / 200, 0, 1, false, false) * spread)
  // The reciprocal form stays finite for a known population as the margin approaches zero.
  const inverseLarge = relativeMargin ** 2
  const large = Math.max(1, Math.ceil(1 / inverseLarge))
  const required =
    population === null
      ? large
      : population === 1
        ? 1
        : Math.max(
            1,
            Math.ceil(population / (1 + (population - 1) * inverseLarge))
          )
  return Number.isSafeInteger(required)
    ? { required, large: Number.isSafeInteger(large) ? large : null }
    : null
}

export { estimateSampleSize, readPercentage, readPopulation }
