import Ajv from "ajv"
import Ajv2020 from "ajv/dist/2020"
import addFormats from "ajv-formats"
import { generateSync, type JsonSchema } from "json-schema-faker"
import { visit } from "jsonc-parser"

type GenerationResult =
  | { kind: "success"; json: string }
  | { kind: "invalidJson" | "invalidSchema"; detail?: string }
  | { kind: "unsupportedDraft" | "noExample" }
  | { kind: "numberPrecision"; value: string }

const draft7 = "http://json-schema.org/draft-07/schema#"
const draft2020 = "https://json-schema.org/draft/2020-12/schema"

function decimalValue(token: string) {
  const [mantissa, power = "0"] = token.toLowerCase().split("e")
  const [whole, fraction = ""] = mantissa!.split(".")
  const sign = whole!.startsWith("-") ? "-" : ""
  const digits = (whole!.slice(sign.length) + fraction).replace(/^0+/u, "")
  if (!digits) return "0"
  const coefficient = digits.replace(/0+$/u, "")
  const scale =
    Number(power) - fraction.length + digits.length - coefficient.length
  return sign + coefficient + "e" + scale
}

function findRoundedNumber(source: string) {
  let rounded: string | undefined
  visit(source, {
    onLiteralValue(value: unknown, offset, length) {
      if (rounded || typeof value !== "number") return
      const token = source.slice(offset, offset + length)
      if (
        !Number.isFinite(value) ||
        decimalValue(token) !== decimalValue(String(value))
      ) {
        rounded = token
      }
    },
  })
  return rounded
}

function serializeExample(value: unknown) {
  return JSON.stringify(
    value,
    (key, field) => {
      // Ajv doesn't apply properties constraints to this key.
      if (key === "__proto__") throw new Error("Unsupported property name")
      return field
    },
    2
  )
}

function generateExample(source: string, seed: number): GenerationResult {
  let value: unknown
  try {
    value = JSON.parse(source)
  } catch (error) {
    return { kind: "invalidJson", detail: String(error) }
  }
  if (
    typeof value !== "boolean" &&
    (!value || typeof value !== "object" || Array.isArray(value))
  ) {
    return { kind: "invalidSchema" }
  }
  const rounded = findRoundedNumber(source)
  if (rounded) return { kind: "numberPrecision", value: rounded }

  const schema = value as JsonSchema
  const declared = typeof schema === "boolean" ? undefined : schema.$schema
  if (declared !== undefined && typeof declared !== "string") {
    return { kind: "invalidSchema" }
  }

  let draft = draft2020
  if (declared !== undefined) {
    switch (declared.replace(/^http:/u, "https:").replace(/#$/u, "")) {
      case "https://json-schema.org/draft-07/schema":
        draft = draft7
        break
      case draft2020:
        break
      default:
        return { kind: "unsupportedDraft" }
    }
  }

  const options = { strict: false, ownProperties: true } as const
  const ajv = draft === draft7 ? new Ajv(options) : new Ajv2020(options)
  addFormats(ajv)
  const normalized =
    typeof schema !== "boolean" && schema.$schema !== undefined
      ? { ...schema, $schema: draft }
      : schema

  let validate
  try {
    validate = ajv.compile(normalized)
  } catch (error) {
    return { kind: "invalidSchema", detail: String(error) }
  }

  // Async validators return promises and aren't part of these JSON Schema drafts.
  if ("$async" in validate) return { kind: "invalidSchema" }

  // Try schema-supplied hints first, then synthesize with and without optional fields.
  const strategies = [
    {
      alwaysFakeOptionals: true,
      useExamplesValue: true,
      useDefaultValue: true,
    },
    { alwaysFakeOptionals: true },
    { optionalsProbability: 0 },
  ]

  for (const [attempt, strategy] of strategies.entries()) {
    try {
      const candidate = generateSync(normalized, {
        ...strategy,
        seed: seed + attempt,
      })
      const json = serializeExample(candidate)
      if (json !== undefined && validate(JSON.parse(json))) {
        return { kind: "success", json }
      }
    } catch {
      // Some schemas have no example or can't be synthesized with this strategy.
    }
  }

  return { kind: "noExample" }
}

export { generateExample }
export type { GenerationResult }
