import { parseDecimalText } from "@workspace/localized-number"

import type { Distribution, Event } from "./core/probability"

const kinds = ["normal", "binomial", "poisson"] as const
const events = ["between", "atMost", "atLeast", "exactly"] as const
type Kind = Distribution["kind"]
type EventKind = Event["kind"]
type Field =
  | "mean"
  | "deviation"
  | "trials"
  | "success"
  | "rate"
  | "lower"
  | "upper"
type InputError =
  | "invalidNumber"
  | "wholeNumber"
  | "trialCount"
  | "positive"
  | "nonnegative"
  | "probabilityRange"
type Form = { event: EventKind; values: Partial<Record<Field, string>> }

const parameterFields: Record<Kind, readonly Field[]> = {
  normal: ["mean", "deviation"],
  binomial: ["trials", "success"],
  poisson: ["rate"],
}

function examples(lang: string): Record<Kind, Form> {
  return {
    normal: {
      event: "between",
      values: { mean: "0", deviation: "1", lower: "-1", upper: "1" },
    },
    binomial: {
      event: "exactly",
      values: {
        trials: "10",
        success: new Intl.NumberFormat(lang, { useGrouping: false }).format(
          0.5
        ),
        lower: "5",
        upper: "6",
      },
    },
    poisson: { event: "atMost", values: { rate: "3", lower: "2", upper: "4" } },
  }
}

function decimalPlaces(text: string) {
  const [coefficient, exponent = "0"] = text.split(/[eE]/)
  const [whole, fraction = ""] = coefficient!.replace(/^[+-]/, "").split(".")
  const digits = (whole! + fraction).replace(/^0+/, "")
  const significant = digits.replace(/0+$/, "")
  const places =
    fraction.length - Number(exponent) - (digits.length - significant.length)
  return { significant, places }
}

function readField(
  field: Field,
  input: string,
  kind: Kind,
  lang: string
): {
  value: number | null
  error?: InputError
} {
  const parsed = parseDecimalText(input.replaceAll("−", "-"), lang)
  if (parsed.kind === "empty") return { value: null }
  if (parsed.kind === "invalid") return { value: null, error: "invalidNumber" }

  const value = Number(parsed.value)
  const { significant, places } = decimalPlaces(parsed.value)
  const wholeNumber =
    Number.isSafeInteger(value) && (significant === "" || places <= 0)
  if (field === "trials" && (!wholeNumber || value < 0)) {
    return { value: null, error: "trialCount" }
  }
  if (
    kind !== "normal" &&
    (field === "lower" || field === "upper") &&
    !wholeNumber
  ) {
    return { value: null, error: "wholeNumber" }
  }
  if (field === "deviation" && value <= 0)
    return { value: null, error: "positive" }
  if (field === "rate" && value < 0)
    return { value: null, error: "nonnegative" }
  if (field === "success") {
    const integerDigits = significant.length - places
    const aboveOne =
      significant !== "" &&
      (integerDigits > 1 || (integerDigits === 1 && significant !== "1"))
    if (value < 0 || aboveOne) return { value: null, error: "probabilityRange" }
  }
  return { value }
}

function makeDistribution(kind: Kind, values: Map<Field, number>) {
  switch (kind) {
    case "normal":
      return {
        kind,
        mean: values.get("mean")!,
        deviation: values.get("deviation")!,
      }
    case "binomial":
      return {
        kind,
        trials: values.get("trials")!,
        success: values.get("success")!,
      }
    case "poisson":
      return { kind, rate: values.get("rate")! }
  }
}

function formatBound(value: number, lang: string) {
  const magnitude = Math.abs(value)
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 17,
    notation:
      magnitude >= 1e12 || (magnitude > 0 && magnitude < 0.00001)
        ? "scientific"
        : "standard",
  }).format(value)
}

function describeEvent(event: Event, lang: string) {
  const bound = formatBound(event.lower, lang)
  switch (event.kind) {
    case "atMost":
      return `P(X ≤ ${bound})`
    case "atLeast":
      return `P(X ≥ ${bound})`
    case "exactly":
      return `P(X = ${bound})`
    case "between":
      return `P(${bound} ≤ X ≤ ${formatBound(event.upper, lang)})`
  }
}

function formatResult(
  value: number,
  lang: string,
  style: "decimal" | "percent"
) {
  return new Intl.NumberFormat(lang, {
    style,
    notation: value > 0 && value < 0.00001 ? "scientific" : "standard",
    maximumSignificantDigits: value >= 1 - 1e-12 && value < 1 ? 17 : 13,
    useGrouping: false,
  }).format(value)
}

export {
  describeEvent,
  events,
  examples,
  formatResult,
  kinds,
  makeDistribution,
  parameterFields,
  readField,
}
export type { EventKind, Field, Form, Kind }
