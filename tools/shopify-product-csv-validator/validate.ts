import { parseProductCsv } from "./csv-input"

import { options, readHeaders } from "./headers"
import type { Issue } from "./issues"

export type Mode = "add" | "update"
const price = /^(?:\d+(?:\.\d*)?|\.\d+)$/
const bool = /^(?:true|false)$/i

function imageUrl(value: string) {
  try {
    return (
      /^https?:\/\//i.test(value) &&
      !/\s/.test(value) &&
      Boolean(new URL(value).hostname)
    )
  } catch {
    return false
  }
}

const formats: [string, string, (value: string) => boolean][] = [
  ["Price", "19.99", (value) => price.test(value)],
  ["Compare-at price", "19.99", (value) => price.test(value)],
  ["Cost per item", "19.99", (value) => price.test(value)],
  ["Inventory quantity", "10", (value) => /^-?\d+$/.test(value)],
  [
    "Continue selling when out of stock",
    "deny / continue",
    (value) => /^(deny|continue)$/i.test(value),
  ],
  [
    "Status",
    "active / draft / archived",
    (value) => /^(active|draft|archived)$/i.test(value),
  ],
  ["Published on online store", "true / false", (value) => bool.test(value)],
  ["Charge tax", "true / false", (value) => bool.test(value)],
  ["Requires shipping", "true / false", (value) => bool.test(value)],
  ["Product image URL", "https://example.com/image.jpg", imageUrl],
  ["Variant image URL", "https://example.com/image.jpg", imageUrl],
]

const standardFulfillment = new Set([
  "manual",
  "shipwire",
  "webgistix",
  "amazon_marketplace_web",
  "gift_card",
])

const variantFields = [
  "SKU",
  "Price",
  "Compare-at price",
  "Cost per item",
  "Barcodes",
  "Inventory tracker",
  "Inventory quantity",
  "Continue selling when out of stock",
  "Weight value (grams)",
  "Weight unit for display",
  "Requires shipping",
  "Charge tax",
  "Variant image URL",
  "Fulfillment service",
]

type Group = {
  start: number
  names: string[]
  combinations: Map<string, number>
}

export type Result = { checked: number; issues: Issue[] }

export function validateCsv(source: string, mode: Mode): Result {
  const parsed = parseProductCsv(source)
  if ("issues" in parsed) return { checked: 0, issues: parsed.issues }

  const issues: Issue[] = []
  const [header = [], ...records] = parsed.records
  const headers = readHeaders(header, issues)
  const display = (key: string) => headers.get(key)?.name ?? key
  if (!headers.has("Title")) {
    issues.push({ row: 1, code: "missingHeader", params: { column: "Title" } })
  }
  let needsHandle = mode === "update"
  let needsOptionHeaders = false
  let checked = 0
  let previousHandle = ""
  const groups = new Map<string, Group>()

  for (const [index, cells] of records.entries()) {
    if (cells.every((value) => !value.trim())) continue
    const row = index + 2
    checked++
    if (cells.length !== header.length) {
      issues.push({
        row,
        code: "rowWidth",
        params: { actual: cells.length, expected: header.length },
      })
      continue
    }

    const value = (key: string) => {
      const column = headers.get(key)
      return column ? cells[column.index]!.trim() : ""
    }
    const add = (
      code: Issue["code"],
      params: NonNullable<Issue["params"]>,
      warning?: true
    ) => {
      issues.push({ row, code, params, warning })
    }
    const rawHandle = value("URL handle")
    const handle = rawHandle.toLowerCase()
    if (handle && !/^[\p{L}\p{N}-]+$/u.test(rawHandle)) {
      add("handleFormat", { column: display("URL handle") })
    }

    const title = value("Title")
    const names = options.map(({ name }) => value(name))
    const values = options.map(({ value: key }) => value(key))
    const variantField = variantFields.find((key) => value(key))
    const imageOnly =
      !title &&
      !names.some(Boolean) &&
      !values.some(Boolean) &&
      !variantField &&
      Boolean(value("Product image URL"))
    const customOptions =
      values.some((option, optionIndex) =>
        Boolean(
          option &&
          (optionIndex > 0 || option.toLowerCase() !== "default title")
        )
      ) || names.some((name) => Boolean(name && name.toLowerCase() !== "title"))
    const requiresHandle =
      mode === "update" ||
      customOptions ||
      imageOnly ||
      (!title && Boolean(variantField))
    needsHandle ||= requiresHandle
    if (requiresHandle && !handle && headers.has("URL handle")) {
      add("missingHandle", { column: display("URL handle") })
    }

    let group = handle ? groups.get(handle) : undefined
    const first = group === undefined
    if (group) {
      if (handle !== previousHandle) {
        add("noncontiguous", { handle: rawHandle, row: group.start })
      }
      if (title) add("repeatedTitle", { row: group.start }, true)
    } else {
      group = { start: row, names, combinations: new Map() }
      if (handle) groups.set(handle, group)
      if (headers.has("Title") && !title && !(!handle && requiresHandle)) {
        add("missingValue", { column: display("Title") })
      }
      if (headers.has("Status") && !value("Status") && title) {
        add("missingValue", { column: display("Status") })
      }
    }
    previousHandle = handle

    for (const [key, expected, valid] of formats) {
      const entry = value(key)
      if (entry && !valid(entry))
        add("invalidValue", { column: display(key), expected })
    }

    if (imageOnly) continue
    const fulfillment = value("Fulfillment service").toLowerCase()
    if (fulfillment && !standardFulfillment.has(fulfillment) && !value("SKU")) {
      add("missingValue", { column: display("SKU") })
    }
    if (
      headers.has("Inventory quantity") &&
      value("Inventory tracker").toLowerCase() === "shopify" &&
      !value("Inventory quantity")
    ) {
      add("missingValue", { column: display("Inventory quantity") }, true)
    }
    if (!first && variantField && !values.some(Boolean) && !group.names[0]) {
      needsOptionHeaders = true
      if (headers.has(options[0]!.value)) {
        add("missingValue", { column: display(options[0]!.value) })
      }
    }
    if (
      mode === "update" &&
      variantField &&
      (!headers.has(options[0]!.name) || !headers.has(options[0]!.value))
    ) {
      add("variantDependency", { column: display(variantField) }, true)
    }

    let validOptions = true
    for (const [optionIndex, { name, value: key }] of options.entries()) {
      const label = names[optionIndex]!
      const entry = values[optionIndex]!
      const groupName = group.names[optionIndex]!
      if ((label || groupName) && !entry) {
        add("missingValue", { column: display(key) })
        validOptions = false
      }
      if (entry && !groupName) {
        if (!first && label) {
          issues.push({
            row: group.start,
            code: "missingValue",
            params: { column: display(name) },
          })
          group.names[optionIndex] = label
        } else {
          add("optionPair", { column: display(key), expected: display(name) })
        }
        validOptions = false
      }
      if (
        entry &&
        optionIndex > 0 &&
        !values[optionIndex - 1] &&
        !group.names[optionIndex - 1]
      ) {
        add("optionPair", {
          column: display(key),
          expected: display(options[optionIndex - 1]!.value),
        })
        validOptions = false
      }
      if (
        !first &&
        label &&
        groupName &&
        label.toLowerCase() !== groupName.toLowerCase()
      ) {
        add("optionName", { column: display(name), expected: groupName })
        validOptions = false
      }
    }
    if (validOptions && values.some(Boolean)) {
      const combination = JSON.stringify(
        values.map((entry) => entry.toLowerCase())
      )
      const original = group.combinations.get(combination)
      if (original) add("duplicateVariant", { row: original })
      else group.combinations.set(combination, row)
    }
  }

  if (needsHandle && !headers.has("URL handle")) {
    issues.push({
      row: 1,
      code: "missingHeader",
      params: { column: "URL handle" },
    })
  }
  if (needsOptionHeaders) {
    for (const column of [options[0]!.name, options[0]!.value]) {
      if (!headers.has(column))
        issues.push({ row: 1, code: "missingHeader", params: { column } })
    }
  }
  if (!checked) {
    issues.push({ row: 1, code: "emptyData" })
  }
  issues.sort((left, right) => left.row - right.row)
  return { checked, issues }
}

export const sample = `Title,URL handle,Option1 name,Option1 value,SKU,Price
Trail T-Shirt,trail-t-shirt,Color,Black,TS-BLK,19.99
,trail-t-shirt,,Blue,TS-BLU,19.99
,trail-t-shirt,,Blue,TS-SECOND,19.99
Camp Mug,camp-mug,,,CM-01,$19.99
`
