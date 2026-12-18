import {
  measure,
  readMeasurement,
  type Measurements,
} from "@workspace/body-measurements"

export const activities = [
  ["sedentary", 1.2],
  ["light", 1.375],
  ["moderate", 1.55],
  ["high", 1.725],
  ["extra", 1.9],
] as const

export type Sex = "female" | "male" | ""
export function calculate(
  input: Measurements,
  years: string,
  sex: Sex,
  lang: string
) {
  const data = measure(input, lang, { height: [120, 230], weight: [35, 250] })
  const age = readMeasurement(years, lang)
  const ageError =
    age !== null && (!age.isInteger() || age.lt(19) || age.gt(78))
  function result() {
    if (!age || ageError || !data.metric || !sex) return
    const { kg, cm } = data.metric
    // Simplified Mifflin–St Jeor equations for resting energy (PMID 2305711).
    const resting = kg
      .times(10)
      .plus(cm.times("6.25"))
      .minus(age.times(5))
      .plus(sex === "male" ? 5 : -161)
    const daily = (factor: number) =>
      resting.times(factor).toDecimalPlaces(0).toNumber().toLocaleString(lang)
    return {
      resting: daily(1),
      totals: activities.map(([, factor]) => daily(factor)),
    }
  }
  return { data, ageError, result: result() }
}
