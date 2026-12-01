import { parseNumber } from "@workspace/localized-number"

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

function readField(
  field: Field,
  input: string,
  kind: Kind,
  lang: string
): {
  value: number | null
  error?: InputError
} {
  const parsed = parseNumber(input.replaceAll("−", "-"), lang)
  if (parsed.kind === "empty") return { value: null }
  if (parsed.kind === "invalid") return { value: null, error: "invalidNumber" }

  const { value } = parsed
  if (field === "trials" && (!Number.isSafeInteger(value) || value < 0)) {
    return { value: null, error: "trialCount" }
  }
  if (
    kind !== "normal" &&
    (field === "lower" || field === "upper") &&
    !Number.isSafeInteger(value)
  ) {
    return { value: null, error: "wholeNumber" }
  }
  if (field === "deviation" && value <= 0)
    return { value: null, error: "positive" }
  if (field === "rate" && value < 0)
    return { value: null, error: "nonnegative" }
  if (field === "success" && (value < 0 || value > 1))
    return { value: null, error: "probabilityRange" }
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

function describeEvent(event: Event, lang: string) {
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 16,
  })
  const bound = format.format(event.lower)
  switch (event.kind) {
    case "atMost":
      return `P(X ≤ ${bound})`
    case "atLeast":
      return `P(X ≥ ${bound})`
    case "exactly":
      return `P(X = ${bound})`
    case "between":
      return `P(${bound} ≤ X ≤ ${format.format(event.upper)})`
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
    maximumSignificantDigits: 13,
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
