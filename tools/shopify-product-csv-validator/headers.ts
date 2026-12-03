import type { Issue } from "./issues"

const aliases: Record<string, string[]> = {
  "URL handle": ["Handle"],
  Description: ["Body (HTML)"],
  "Product category": ["Product Category"],
  Collection: ["Category"],
  "Published on online store": ["Published"],
  SKU: ["Variant SKU"],
  Barcodes: ["Barcode", "Variant Barcode", "Variant Barcodes"],
  Price: ["Variant Price"],
  "Compare-at price": ["Variant Compare At Price", "Variant Compare-at Price"],
  "Cost per item": ["Cost per Item"],
  "Charge tax": ["Variant Taxable"],
  "Inventory tracker": ["Variant Inventory Tracker"],
  "Inventory quantity": ["Variant Inventory Qty"],
  "Continue selling when out of stock": ["Variant Inventory Policy"],
  "Weight value (grams)": ["Variant Grams"],
  "Weight unit for display": ["Variant Weight Unit"],
  "Requires shipping": ["Variant Requires Shipping"],
  "Fulfillment service": ["Variant Fulfillment Service"],
  "Product image URL": ["Image Src"],
  "Image position": ["Image Position"],
  "Image alt text": ["Image Alt Text"],
  "Variant image URL": ["Variant Image"],
  "Gift card": ["Gift Card"],
  "SEO title": ["SEO Title"],
  "SEO description": ["SEO Description"],
  "Tax code": ["Variant Tax Code"],
}

export const options = [1, 2, 3].map((index) => ({
  name: `Option${index} name`,
  value: `Option${index} value`,
  link: `Option${index} LinkedTo`,
}))

for (const [index, column] of options.entries()) {
  aliases[column.name] = [`Option${index + 1} Name`]
  aliases[column.value] = [`Option${index + 1} Value`]
  aliases[column.link] = [`Option${index + 1} Linked To`]
}

const knownHeaders = new Map<string, { key: string; exact: string[] }>(
  Object.entries(aliases).map(([key, old]) => [
    key.toLowerCase(),
    { key, exact: [key, ...old] },
  ])
)

for (const [key, old] of Object.entries(aliases)) {
  for (const name of old)
    knownHeaders.set(name.toLowerCase(), { key, exact: [key, ...old] })
}

for (const key of [
  "Title",
  "Vendor",
  "Type",
  "Tags",
  "Status",
  "Unit price total measure",
  "Unit price total measure unit",
  "Unit price base measure",
  "Unit price base measure unit",
  "Packed product length",
  "Packed product width",
  "Packed product height",
  "Packed product dimension unit",
]) {
  knownHeaders.set(key.toLowerCase(), { key, exact: [key] })
}

const additionalHeader =
  /^(?:(?:Included|Price|Compare(?:-| )at price) \/ .+|Google Shopping \/ .+|product\.metafields\.[\w-]+\.[\w-]+|.+ \(product\.metafields\.[\w-]+\.[\w-]+\))$/i

export function readHeaders(values: string[], issues: Issue[]) {
  const headers = new Map<string, { name: string; index: number }>()
  for (const [index, raw] of values.entries()) {
    const name = raw.trim()
    if (!name) {
      issues.push({
        row: 1,
        code: "blankHeader",
        params: { position: index + 1 },
      })
      continue
    }
    const known = knownHeaders.get(name.toLowerCase())
    const key = known?.key ?? name.toLowerCase()
    if (headers.has(key)) {
      issues.push({ row: 1, code: "duplicateHeader", params: { column: name } })
      continue
    }
    headers.set(key, { name, index })
    if (known && !known.exact.includes(raw)) {
      issues.push({
        row: 1,
        code: "renameHeader",
        warning: raw === name ? true : undefined,
        params: {
          column: raw,
          expected: known.exact.includes(name) ? name : known.key,
        },
      })
    } else if (!known && !additionalHeader.test(name)) {
      issues.push({
        row: 1,
        code: "unknownHeader",
        warning: true,
        params: { column: name },
      })
    }
  }
  return headers
}
