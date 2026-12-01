import Ajv from "ajv"
import Ajv2020 from "ajv/dist/2020"
import addFormats from "ajv-formats"
import { generateSync, type JsonSchema } from "json-schema-faker"

type GenerationResult =
  | { kind: "success"; json: string }
  | { kind: "invalidJson" | "invalidSchema"; detail?: string }
  | { kind: "unsupportedDraft" | "noExample" }

const draft7 = "http://json-schema.org/draft-07/schema#"
const draft2020 = "https://json-schema.org/draft/2020-12/schema"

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

  const ajv =
    draft === draft7
      ? new Ajv({ strict: false })
      : new Ajv2020({ strict: false })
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
        maxDefaultItems: 3,
      })
      const json = JSON.stringify(candidate, null, 2)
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
