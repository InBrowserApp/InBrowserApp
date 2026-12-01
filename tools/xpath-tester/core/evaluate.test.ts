// @vitest-environment jsdom

import { afterEach, expect, it, vi } from "vitest"
import { evaluateXPath } from "./evaluate"

const xml =
  '<catalog><book id="a">First</book><book id="b">Second</book></catalog>'

afterEach(() => vi.restoreAllMocks())

it("returns element markup and attribute or text values", () => {
  expect(evaluateXPath(xml, "//book[2]", "")).toMatchObject({
    kind: "nodes",
    count: 1,
    value: '<book id="b">Second</book>',
  })
  expect(evaluateXPath(xml, "//book/@id", "")).toMatchObject({
    kind: "nodes",
    count: 2,
    value: "a\nb",
  })
  expect(evaluateXPath(xml, "//book[1]/text()", "")).toMatchObject({
    kind: "nodes",
    count: 1,
    value: "First",
  })
  expect(evaluateXPath(xml, "//missing", "")).toMatchObject({
    kind: "nodes",
    count: 0,
    value: "",
  })
})

it("preserves numeric, Boolean, and string result types", () => {
  expect(evaluateXPath(xml, "count(//book)", "")).toMatchObject({
    kind: "number",
    value: "2",
  })
  expect(evaluateXPath(xml, "boolean(//missing)", "")).toMatchObject({
    kind: "boolean",
    value: "false",
  })
  expect(evaluateXPath(xml, "string(//book[1])", "")).toMatchObject({
    kind: "string",
    value: "First",
  })
})

it("reports XML syntax separately from XPath and bad namespace declarations", () => {
  expect(evaluateXPath("<catalog>", "//book", "")).toMatchObject({
    kind: "invalidXml",
    detail: expect.any(String),
  })
  expect(evaluateXPath(xml, "//*[", "")).toMatchObject({
    kind: "invalidXPath",
    detail: expect.any(String),
  })
  for (const input of ["bad", "=urn:books", "b=  "]) {
    expect(evaluateXPath(xml, "//book", "\n" + input)).toEqual({
      kind: "invalidNamespaces",
      line: 2,
    })
  }
})

it("reads the concise error text from a Chromium-style parser error", () => {
  const failure = new DOMParser().parseFromString(
    '<parsererror xmlns="http://www.w3.org/1999/xhtml"><div style="font-family:monospace">Unexpected closing tag</div><h3>Technical details</h3></parsererror>',
    "application/xml"
  )
  vi.spyOn(DOMParser.prototype, "parseFromString").mockReturnValueOnce(failure)
  expect(evaluateXPath("<bad>", "//*", "")).toEqual({
    kind: "invalidXml",
    detail: "Unexpected closing tag",
  })
})

it("treats ordinary elements named parsererror as XML data", () => {
  expect(evaluateXPath("<parsererror/>", "/*", "")).toMatchObject({
    kind: "nodes",
    count: 1,
  })
  expect(
    evaluateXPath(
      '<parsererror xmlns="http://www.w3.org/1999/xhtml"><div>data</div></parsererror>',
      "/*",
      ""
    )
  ).toMatchObject({ kind: "nodes", count: 1 })
})

it("passes declared, custom and collision-free default namespace prefixes to the XPath engine", () => {
  const nativeEvaluate = Document.prototype.evaluate
  const spy = vi
    .spyOn(Document.prototype, "evaluate")
    .mockImplementationOnce(function (
      this: Document,
      _expression,
      context,
      resolver,
      type,
      previous
    ) {
      const lookup = resolver as (prefix: string | null) => string | null
      expect(lookup("ns3")).toBe("urn:books")
      expect(lookup("ns")).toBe("urn:declared")
      expect(lookup("ns2")).toBe("urn:override?key=value")
      expect(lookup("missing")).toBeNull()
      expect(lookup(null)).toBeNull()
      return nativeEvaluate.call(
        this,
        "count(//book)",
        context,
        resolver,
        type,
        previous
      )
    })
  const namespaced =
    '<catalog xmlns="urn:books" xmlns:ns="urn:declared"><book/></catalog>'
  expect(
    evaluateXPath(
      namespaced,
      "count(//ns3:book)",
      "\nns2 = urn:override?key=value"
    )
  ).toMatchObject({
    kind: "number",
    defaultPrefix: "ns3",
  })
  expect(spy).toHaveBeenCalledOnce()
  expect(evaluateXPath('<root xmlns="urn:books"/>', "//*", "")).toMatchObject({
    defaultPrefix: "ns",
  })
})
