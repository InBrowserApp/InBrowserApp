// @vitest-environment jsdom

import { expect, it } from "vitest"

import { sample, validateFeed } from "./validate"

const namespace = "http://base.google.com/ns/1.0"
const validItem = `
<g:id>mug-001</g:id>
<g:title>Insulated Mug</g:title>
<g:description>A sturdy mug with a travel lid.</g:description>
<g:link>https://example.com/mug</g:link>
<g:image_link>https://example.com/img/mug.jpg</g:image_link>
<g:price>19.99 USD</g:price>
<g:availability>in_stock</g:availability>`
const rss = (...items: string[]) =>
  `<?xml version="1.0"?><rss version="2.0" xmlns:g="${namespace}"><channel>${items.map((item) => `<item>${item}</item>`).join("")}</channel></rss>`

it("accepts the required fields in tab-delimited files and Google RSS feeds", () => {
  const tsv = sample.split("\n").slice(0, 2).join("\n")
  expect(validateFeed("\uFEFF" + tsv)).toEqual({ checked: 1, findings: [] })
  expect(validateFeed(rss(validItem))).toEqual({ checked: 1, findings: [] })
  for (const availability of ["in stock", "out of stock"]) {
    expect(
      validateFeed(rss(validItem.replace("in_stock", availability)))
    ).toEqual({
      checked: 1,
      findings: [],
    })
  }
})

it("uses the Google product ID in an Atom feed and falls back to native Atom values", () => {
  const entry = (standardId: string, product?: string) => `<entry>
    <id>${standardId}</id>
    ${product ? `<g:id>${product}</g:id>` : ""}
    <title>Foldable Tote</title><summary>Durable canvas tote.</summary>
    <link rel="self" href="https://example.com/feed/entry"/>
    <link rel="alternate" href="https://example.com/product/tote"/>
    <g:image_link>https://example.com/img/tote.jpg</g:image_link>
    <g:price>15 CAD</g:price><g:availability>in_stock</g:availability>
  </entry>`
  const report = validateFeed(
    `<feed xmlns="http://www.w3.org/2005/Atom" xmlns:g="${namespace}">${entry("atom-1", "product-A")}${entry("product-A")}</feed>`
  )
  expect(report).toMatchObject({
    checked: 2,
    findings: [
      {
        code: "duplicateId",
        id: "product-A",
        location: { kind: "item", number: 2 },
        params: { previous: { kind: "item", number: 1 } },
      },
    ],
  })
})

it("recognizes RSS 1.0 and merchant attributes with a custom namespace prefix", () => {
  const xml = `<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns="http://purl.org/rss/1.0/" xmlns:merch="${namespace}">
  <item>${validItem.replaceAll("g:", "merch:")}</item></rdf:RDF>`
  expect(validateFeed(xml)).toEqual({ checked: 1, findings: [] })
})

it("reports the sample issues with row, attribute, and ID where available", () => {
  expect(validateFeed(sample)).toMatchObject({
    checked: 3,
    findings: [
      {
        location: { kind: "row", number: 3 },
        id: "desk-lamp",
        field: "link",
        code: "invalidUrl",
      },
      {
        location: { kind: "row", number: 4 },
        code: "missingValue",
        params: { field: "id" },
      },
      {
        location: { kind: "row", number: 4 },
        code: "missingValue",
        params: { field: "price" },
      },
      { location: { kind: "row", number: 4 }, code: "missingAvailabilityDate" },
    ],
  })
})

it("flags duplicate IDs and supported-value problems in XML items", () => {
  const wrong = validItem
    .replace("19.99 USD", "$19.99")
    .replace(">in_stock<", ">instock<")
  expect(validateFeed(rss(validItem, wrong)).findings).toMatchObject([
    { code: "duplicateId", location: { kind: "item", number: 2 } },
    { code: "invalidAvailability", field: "availability" },
    { code: "invalidPrice", field: "price" },
  ])
})

it("warns if Merchant Center would round a price", () => {
  const report = validateFeed(rss(validItem.replace("19.99 USD", "19.999 USD")))
  expect(report.findings).toMatchObject([
    { code: "pricePrecision", field: "price", warning: true },
  ])
})

it("uses a single missing header error and distinguishes comma-delimited staging data", () => {
  const report = validateFeed(
    "id,title,description,link,image_link,price\na,Tote,Canvas,https://example.com/a,https://example.com/a.jpg,19.99 USD\nb,Bag,Linen,https://example.com/b,https://example.com/b.jpg,20 USD"
  )
  expect(report).toEqual({
    checked: 2,
    findings: [
      { code: "delimitedFormat", warning: true },
      {
        code: "missingHeader",
        params: { field: "availability" },
        location: { kind: "row", number: 1 },
      },
    ],
  })
})

it("rejects invalid XML markup and unsupported XML types", () => {
  expect(validateFeed("<rss><channel><item>").findings).toEqual([
    { code: "invalidXml" },
  ])
  expect(validateFeed("<catalog><product/></catalog>").findings).toEqual([
    { code: "unsupportedXml" },
  ])
})

it("accepts structured title and description and validates content and sale currency", () => {
  const xml = validItem
    .replace(
      "<g:title>Insulated Mug</g:title>",
      "<g:structured_title><g:content>Insulated Mug</g:content></g:structured_title>"
    )
    .replace(
      "<g:description>A sturdy mug with a travel lid.</g:description>",
      "<g:structured_description><g:content>A sturdy mug.</g:content></g:structured_description>"
    )
  expect(validateFeed(rss(xml)).findings).toEqual([])
  expect(
    validateFeed(rss(xml + "<g:sale_price>10 EUR</g:sale_price>")).findings
  ).toMatchObject([{ code: "saleCurrency", field: "sale_price" }])
  expect(
    validateFeed(
      rss(
        xml.replace(
          "<g:content>Insulated Mug</g:content>",
          "<g:digital_source_type>default</g:digital_source_type>"
        )
      )
    ).findings
  ).toMatchObject([{ code: "missingValue", params: { field: "title" } }])
})

it("checks normalized link syntax without making network requests", () => {
  const item = validItem
    .replace("https://example.com/mug", "https:///example.com/mug")
    .replace("mug.jpg", "bad%GG.jpg")
  expect(validateFeed(rss(item)).findings).toMatchObject([
    { code: "invalidUrl", field: "link" },
    { code: "invalidUrl", field: "image_link" },
  ])
  expect(
    validateFeed(rss(validItem.replace("mug.jpg", "blue%20%E8%8C%B6.jpg")))
      .findings
  ).toEqual([])
  for (const invalid of ["茶杯", "mug{new}"]) {
    expect(
      validateFeed(rss(validItem.replace("/mug<", `/${invalid}<`))).findings
    ).toMatchObject([{ code: "invalidUrl", field: "link" }])
  }
  expect(
    validateFeed(rss(validItem.replace("mug.jpg", "x".repeat(2000)))).findings
  ).toMatchObject([
    { code: "tooLong", params: { field: "image_link", limit: 2000 } },
  ])
})

it("reports invalid row widths and preserves spreadsheet rows through multiline fields", () => {
  const input =
    'id\ttitle\tdescription\tlink\timage_link\tprice\tavailability\r\na\tTote\t"Canvas\r\nLinen"\thttps://example.com/tote\thttps://example.com/tote.jpg\t10 GBP\tin_stock\r\nb\tMug'
  expect(validateFeed(input)).toMatchObject({
    checked: 1,
    findings: [{ code: "rowWidth", location: { kind: "row", number: 3 } }],
  })
})

it("retains tab delimiters when all the data rows have too few fields", () => {
  const report = validateFeed("id\tprice\navailable")
  expect(report).toEqual({
    checked: 0,
    findings: [
      {
        code: "rowWidth",
        location: { kind: "row", number: 2 },
        params: { actual: 1, expected: 2 },
      },
    ],
  })
})
