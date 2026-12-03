import { requiredFields } from "./feed-types"
import type { Finding, Location } from "./feed-types"
import { readFeed } from "./read-feed"

const stock = new Set(["in_stock", "out_of_stock", "preorder", "backorder"])
const currencies = new Set(Intl.supportedValuesOf("currency"))

function validUrl(value: string) {
  if (
    !/^https?:\/\/[^/?#]/i.test(value) ||
    /[^!-~]|[<>"{}|^`\\]|%(?![\da-f]{2})/i.test(value)
  )
    return false
  try {
    const url = new URL(value)
    return Boolean(url.hostname) && !url.username && !url.password
  } catch {
    return false
  }
}

function validAvailabilityDate(value: string) {
  const match =
    /^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2}))?$/.exec(
      value
    )
  if (!match || !Number.isFinite(Date.parse(value))) return false
  const day = Date.parse(match[1]!)
  return (
    Number.isFinite(day) && new Date(day).toISOString().startsWith(match[1]!)
  )
}

function parsePrice(value: string) {
  const match = /^(\d+(?:\.(\d+))?)(?: ([A-Z]{3}))?$/.exec(value)
  if (!match) return null
  const amount = Number(match[1])
  const currency = match[3]
  return Number.isFinite(amount) && (!currency || currencies.has(currency))
    ? { amount, currency, decimalPlaces: match[2]?.length ?? 0 }
    : null
}

export type Report = { checked: number; findings: Finding[] }

export function validateFeed(source: string): Report {
  const { products, findings, headers } = readFeed(source)
  if (!products.length) {
    if (!findings.some((issue) => !issue.warning))
      findings.push({ code: "noProducts" })
    return { checked: 0, findings }
  }

  if (headers) {
    for (const requirement of requiredFields) {
      const alt =
        "alternative" in requirement ? requirement.alternative : undefined
      if (!headers.has(requirement.field) && !(alt && headers.has(alt)))
        findings.push({
          location: { kind: "row", number: 1 },
          code: "missingHeader",
          params: { field: requirement.field },
        })
    }
  }

  const seen = new Map<string, Location>()
  for (const { location, fields } of products) {
    const value = (key: string) => {
      const raw = fields.get(key)?.find(Boolean) ?? ""
      if (
        !headers ||
        (key !== "structured_title" && key !== "structured_description")
      )
        return raw
      return raw
        .replace(/^(?:default|trained_algorithmic_media)?:/, "")
        .replace(/^"|"$/g, "")
        .trim()
    }
    const id = value("id")
    const add = (
      code: Finding["code"],
      field?: string,
      params?: Finding["params"],
      warning?: true
    ) => {
      findings.push({ location, id, code, field, params, warning })
    }

    for (const requirement of requiredFields) {
      const { field } = requirement
      const alt =
        "alternative" in requirement ? requirement.alternative : undefined
      if (headers && !headers.has(field) && !(alt && headers.has(alt))) continue
      if (!value(field) && !(alt && value(alt))) {
        add("missingValue", undefined, {
          field: alt && headers?.has(alt) && !headers.has(field) ? alt : field,
        })
      }
    }
    for (const [key, values] of fields) {
      if (values.length > 1) add("duplicateField", undefined, { field: key })
    }

    if (id) {
      const previous = seen.get(id)
      if (previous) add("duplicateId", "id", { previous })
      else seen.set(id, location)
    }
    for (const [field, limit] of [
      ["id", 50],
      ["title", 150],
      ["structured_title", 150],
      ["description", 5000],
      ["structured_description", 5000],
    ] as const) {
      if (Array.from(value(field)).length > limit)
        add("tooLong", undefined, { field, limit })
    }

    for (const field of ["link", "image_link", "mobile_link"]) {
      const url = value(field)
      if (url.length > 2000) add("tooLong", undefined, { field, limit: 2000 })
      else if (url && !validUrl(url)) add("invalidUrl", field)
    }
    const availability = value("availability").replaceAll(" ", "_")
    const date = value("availability_date")
    if (availability && !stock.has(availability))
      add("invalidAvailability", "availability")
    if (!date && (availability === "preorder" || availability === "backorder"))
      add("missingAvailabilityDate", "availability_date")
    if (date && !validAvailabilityDate(date))
      add("invalidDate", "availability_date")

    const prices = new Map<string, NonNullable<ReturnType<typeof parsePrice>>>()
    for (const field of ["price", "sale_price"]) {
      const raw = value(field)
      if (!raw) continue
      const price = parsePrice(raw)
      if (!price) {
        add("invalidPrice", field)
        continue
      }
      prices.set(field, price)
      if (!price.currency) add("missingCurrency", undefined, { field }, true)
      if (price.decimalPlaces > 2) add("pricePrecision", field, undefined, true)
      if (price.amount === 0) add("zeroPrice", field, undefined, true)
    }
    const regular = prices.get("price")
    const sale = prices.get("sale_price")
    if (regular && sale) {
      if (
        regular.currency &&
        sale.currency &&
        regular.currency !== sale.currency
      )
        add("saleCurrency", "sale_price")
      else if (regular.amount <= sale.amount) add("saleAmount", "sale_price")
    }
  }
  findings.sort(
    (left, right) =>
      (left.location?.number ?? 0) - (right.location?.number ?? 0)
  )
  return { checked: products.length, findings }
}

export const sample = [
  ["id", "title", "description", "link", "image_link", "availability", "price"],
  [
    "travel-mug",
    "Travel mug",
    "An insulated mug with a spill-resistant lid.",
    "https://example.com/mug",
    "https://example.com/images/mug.jpg",
    "in_stock",
    "19.99 USD",
  ],
  [
    "desk-lamp",
    "Desk lamp",
    "A dimmable LED desk lamp.",
    "example.com/desk lamp",
    "https://example.com/images/lamp.jpg",
    "in_stock",
    "34.90 USD",
  ],
  [
    "",
    "Canvas tote",
    "A reusable cotton bag.",
    "https://example.com/tote",
    "https://example.com/images/tote.jpg",
    "preorder",
    "",
  ],
]
  .map((cells) => cells.join("\t"))
  .join("\n")
