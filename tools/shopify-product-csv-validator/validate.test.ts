import { expect, it } from "vitest"

import { sample, validateCsv } from "./validate"

it("accepts title-only new products, with a BOM and quoted commas", () => {
  expect(
    validateCsv('\uFEFFTitle\r\n"Red, cotton shirt"\r\nBlue shirt\r\n', "add")
  ).toEqual({
    checked: 2,
    issues: [],
  })
})

it("requires the handle column to update products or create variants", () => {
  expect(validateCsv("Title\nShirt", "update").issues).toContainEqual({
    row: 1,
    code: "missingHeader",
    params: { column: "URL handle" },
  })
  expect(
    validateCsv("Title,Option1 name,Option1 value\nShirt,Color,Blue", "add")
      .issues
  ).toEqual([
    { row: 1, code: "missingHeader", params: { column: "URL handle" } },
  ])
})

it("accepts official and legacy headers, continuation rows, and additional images", () => {
  const valid = [
    "Handle,Title,Option1 Name,Option1 Value,Variant Price,Status,Image Src,Option1 Linked To,Variant Barcodes,Price / Japan,Color (product.metafields.shopify.color-pattern)",
    "shirt,T-shirt,Color,Black,19.99,Active,https://example.com/black.jpg,,,,",
    "shirt,,,Blue,19.99,,,,,,",
    "shirt,,,,,,https://example.com/back.jpg,,,,",
  ].join("\r\n")
  expect(validateCsv(valid, "add")).toEqual({ checked: 3, issues: [] })
})

it("finds sample errors at their spreadsheet row and identifies the duplicate", () => {
  expect(validateCsv(sample, "add")).toMatchObject({
    checked: 4,
    issues: [
      { row: 4, code: "duplicateVariant", params: { row: 3 } },
      {
        row: 5,
        code: "invalidValue",
        params: { column: "Price", expected: "19.99" },
      },
    ],
  })
})

it("uses spreadsheet row numbers with multiline cells and blank records", () => {
  const csv =
    'Title,Description,Price\r\nShirt,"One\r\nTwo",8.50\r\n\r\nCap,Cap,$15'
  expect(validateCsv(csv, "add")).toMatchObject({
    checked: 2,
    issues: [{ row: 4, code: "invalidValue", params: { column: "Price" } }],
  })
})

it("reports misaligned records, broken quoting and non-comma-separated exports", () => {
  expect(validateCsv("Title,Price\nHat,10.00,extra", "add").issues).toEqual([
    { row: 2, code: "rowWidth", params: { actual: 3, expected: 2 } },
  ])
  expect(validateCsv('Title,Price\n"Hat,10.00', "add").issues).toContainEqual({
    row: 2,
    code: "quote",
  })
  expect(validateCsv("Title;Price\nHat;10.00", "add").issues).toEqual([
    { row: 1, code: "delimiter" },
  ])
})

it("identifies repeated groups, option changes, and missing handles", () => {
  const csv = [
    "Title,URL handle,Option1 name,Option1 value",
    "Shirt,shirt,Color,Black",
    "Mug,mug,,",
    ",shirt,Size,Small",
    "Hat,,Color,Red",
  ].join("\n")
  expect(validateCsv(csv, "add").issues).toMatchObject([
    { row: 4, code: "noncontiguous", params: { handle: "shirt", row: 2 } },
    { row: 4, code: "optionName", params: { expected: "Color" } },
    { row: 5, code: "missingHandle" },
  ])
})

it("reports column problems without treating store-defined headers as errors", () => {
  const csv =
    "title, Handle ,URL handle,,product.metafields.custom.foo,Inventory quaantity\nMug,mug,mug,,,9"
  expect(validateCsv(csv, "add").issues).toMatchObject([
    {
      row: 1,
      code: "renameHeader",
      params: { column: "title", expected: "Title" },
    },
    {
      row: 1,
      code: "renameHeader",
      params: { column: " Handle ", expected: "Handle" },
    },
    { row: 1, code: "duplicateHeader", params: { column: "URL handle" } },
    { row: 1, code: "blankHeader", params: { position: 4 } },
    {
      row: 1,
      code: "unknownHeader",
      params: { column: "Inventory quaantity" },
    },
  ])
})

it("flags variant dependency risk on updates while allowing a plain product update", () => {
  expect(validateCsv("Title,URL handle\nHat,hat", "update").issues).toEqual([])
  expect(
    validateCsv("Title,Handle,Variant SKU\nHat,hat,HAT-001", "update").issues
  ).toMatchObject([
    {
      row: 2,
      warning: true,
      code: "variantDependency",
      params: { column: "Variant SKU" },
    },
  ])
})

it("requires option columns for continuation rows with variant data", () => {
  expect(
    validateCsv(
      "Title,Handle,Variant SKU\nHat,hat,HAT-RED\n,hat,HAT-BLUE",
      "add"
    ).issues
  ).toEqual([
    { row: 1, code: "missingHeader", params: { column: "Option1 name" } },
    { row: 1, code: "missingHeader", params: { column: "Option1 value" } },
  ])
})

it("catches stray quotes in unquoted fields without rejecting escaped quotes", () => {
  expect(
    validateCsv('Title,Description\nHat,red"stripe', "add").issues
  ).toEqual([{ row: 2, code: "quote" }])
  expect(
    validateCsv('Title,Description\nHat,"red ""stripe"""', "add").issues
  ).toEqual([])
})

it("requires SKU for a custom fulfillment service and warns about blank tracked stock", () => {
  const csv = [
    "Title,Fulfillment service,SKU,Inventory tracker,Inventory quantity",
    "Hat,custom-fulfillment,,shopify,",
    "Mug,manual,,,",
  ].join("\n")
  expect(validateCsv(csv, "add").issues).toMatchObject([
    { row: 2, code: "missingValue", params: { column: "SKU" } },
    {
      row: 2,
      code: "missingValue",
      warning: true,
      params: { column: "Inventory quantity" },
    },
  ])
})
