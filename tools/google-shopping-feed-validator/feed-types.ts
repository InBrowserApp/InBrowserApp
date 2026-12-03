export type Location = { kind: "row" | "item"; number: number }

type Code =
  | "noProducts"
  | "invalidXml"
  | "unsupportedXml"
  | "delimitedFormat"
  | "invalidQuotes"
  | "rowWidth"
  | "missingHeader"
  | "renameHeader"
  | "duplicateHeader"
  | "missingValue"
  | "duplicateField"
  | "duplicateId"
  | "tooLong"
  | "invalidPrice"
  | "missingCurrency"
  | "pricePrecision"
  | "zeroPrice"
  | "invalidAvailability"
  | "missingAvailabilityDate"
  | "invalidDate"
  | "invalidUrl"
  | "saleCurrency"
  | "saleAmount"

export type Finding = {
  code: Code
  location?: Location
  field?: string
  id?: string
  warning?: true
  params?: Record<string, number | string | Location>
}

export type Product = { location: Location; fields: Map<string, string[]> }

export type ParsedFeed = {
  products: Product[]
  findings: Finding[]
  headers?: ReadonlySet<string>
}

export const requiredFields = [
  { field: "id" },
  { field: "title", alternative: "structured_title" },
  { field: "description", alternative: "structured_description" },
  { field: "link" },
  { field: "image_link" },
  { field: "price" },
  { field: "availability" },
] as const satisfies ReadonlyArray<{ field: string; alternative?: string }>

export const fields = new Set([
  "id",
  "title",
  "structured_title",
  "description",
  "structured_description",
  "link",
  "image_link",
  "mobile_link",
  "price",
  "sale_price",
  "availability",
  "availability_date",
])
