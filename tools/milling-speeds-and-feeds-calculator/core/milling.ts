import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const NumberValue = Decimal.clone({ precision: 40 })
const pi = NumberValue.acos(-1)

export type Unit = "metric" | "inch"
const defaults = {
  diameter: "10",
  teeth: "4",
  speed: "120",
  chip: "0.05",
  maxRpm: "",
  maxFeed: "",
}
export type Field = keyof typeof defaults
export type Inputs = Record<Field, { text: string; unit: Unit }>

export function format(value: Decimal, lang: string, digits = 10) {
  const separator = new Intl.NumberFormat(lang, {
    numberingSystem: "latn",
  }).format(1.1)[1]!
  return value.toSignificantDigits(digits).toFixed().replace(".", separator)
}

// A displayed or copied feed must not round up past a machine limit.
export function formatFeed(feed: Decimal, lang: string) {
  return format(feed.toSignificantDigits(10, Decimal.ROUND_DOWN), lang)
}

export function example(lang: string): Inputs {
  const metric = (text: string) => ({ text, unit: "metric" as const })
  return {
    diameter: metric(defaults.diameter),
    teeth: metric(defaults.teeth),
    speed: metric(defaults.speed),
    chip: metric(format(new NumberValue(defaults.chip), lang)),
    maxRpm: metric(""),
    maxFeed: metric(""),
  }
}

// Keep each entry in the units in which it was typed. Converting a rounded
// display value back can otherwise cost one RPM at an exact feed limit.
const inchFactor = {
  diameter: 25.4,
  teeth: 1,
  speed: 0.3048,
  chip: 25.4,
  maxRpm: 1,
  maxFeed: 25.4,
}
export function integerField(field: Field) {
  return field === "teeth" || field === "maxRpm"
}

export function calculate(inputs: Inputs, unit: Unit, lang: string) {
  const errors: Partial<Record<Field, "positive" | "integer">> = {}
  const display = { ...defaults }
  function read(field: Field) {
    const { text, unit: source } = inputs[field]
    display[field] = text
    if ((field === "maxFeed" || field === "maxRpm") && !text.trim())
      return new NumberValue(Infinity)
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    const value = new NumberValue(
      parsed.kind === "valid" && !/e/i.test(parsed.value) ? parsed.value : NaN
    )
    const integer = integerField(field)
    if (!value.gt(0) || (integer && !value.isInteger())) {
      errors[field] = integer ? "integer" : "positive"
      return value
    }
    const factor = inchFactor[field]
    const metric = source === "inch" ? value.times(factor) : value
    if (source !== unit && factor !== 1) {
      display[field] = format(
        unit === "inch" ? metric.div(factor) : metric,
        lang
      )
    }
    return metric
  }
  const diameter = read("diameter"),
    teeth = read("teeth"),
    speed = read("speed"),
    chip = read("chip"),
    maxRpm = read("maxRpm"),
    maxFeed = read("maxFeed")
  if (Object.keys(errors).length) return { errors, display }
  const circumference = diameter.times(pi)
  const unlimited = speed.times(1000).divToInt(circumference)
  const travel = chip.times(teeth)
  const feedLimit = maxFeed.divToInt(travel)
  const rpm = NumberValue.min(unlimited, maxRpm, feedLimit)
  if (rpm.lt(1)) return { errors, display, low: true }
  const lengthUnit = unit === "inch" ? 25.4 : 1
  const actual = circumference.times(rpm).div(unit === "inch" ? 304.8 : 1000)
  return {
    errors,
    display,
    result: {
      rpm,
      feed: travel.times(rpm).div(lengthUnit),
      perRev: travel.div(lengthUnit),
      actual,
      unlimited,
      rpmCap: rpm.lt(unlimited) && rpm.eq(maxRpm),
      feedCap: rpm.lt(unlimited) && rpm.eq(feedLimit),
    },
  }
}
