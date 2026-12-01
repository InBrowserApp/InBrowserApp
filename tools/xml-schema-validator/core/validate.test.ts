import { XmlLibError, XsdValidator } from "libxml2-wasm"
import { afterEach, expect, it, vi } from "vitest"
import { validateXmlSchema } from "./validate"

const schema =
  '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"><xs:element name="price" type="xs:decimal"/></xs:schema>'
const simpleTypes =
  '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"><xs:simpleType name="amount"><xs:restriction base="xs:decimal"/></xs:simpleType></xs:schema>'
const depends =
  '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"><xs:include schemaLocation="types.xsd"/><xs:element name="price" type="amount"/></xs:schema>'

function validate(
  xml: string,
  xsd = schema,
  dependencies: { name: string; bytes: Uint8Array }[] = []
) {
  return validateXmlSchema({ xml, xsd, dependencies })
}

afterEach(() => vi.restoreAllMocks())

it("checks an XSD element type and reports the line and node path", () => {
  expect(validate("<price>49.50</price>")).toEqual({ kind: "valid" })
  expect(validate("<!-- invoice -->\n<price>unknown</price>")).toMatchObject({
    kind: "mismatch",
    issues: [
      {
        file: "document.xml",
        line: 2,
        path: "/price",
        message: expect.stringContaining("decimal"),
      },
    ],
  })
})

it("distinguishes XML syntax, XSD syntax, and schema compilation errors", () => {
  expect(validate("<price>unclosed")).toMatchObject({ kind: "invalidXml" })
  expect(validate("<price>49.50</price>", "<schema>unclosed")).toMatchObject({
    kind: "invalidSchema",
  })
  expect(validate("<price>49.50</price>", "<notschema />")).toMatchObject({
    kind: "invalidSchema",
  })
})

it("uses caller-supplied includes and releases them before the next run", () => {
  const document = "<price>49.50</price>"
  const required = [
    { name: "types.xsd", bytes: new TextEncoder().encode(simpleTypes) },
  ]
  expect(validate(document, depends, required)).toEqual({ kind: "valid" })
  expect(validate(document, depends)).toMatchObject({
    kind: "invalidSchema",
    issues: expect.arrayContaining([
      expect.objectContaining({
        message: expect.stringContaining("types.xsd"),
      }),
    ]),
  })
})

it("checks namespace-qualified XML using an imported type", () => {
  const main = `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:t="urn:types"
    targetNamespace="urn:invoices" elementFormDefault="qualified">
    <xs:import namespace="urn:types" schemaLocation="types.xsd"/>
    <xs:element name="price" type="t:amount"/>
  </xs:schema>`
  const imported = simpleTypes.replace(
    "<xs:schema ",
    '<xs:schema targetNamespace="urn:types" '
  )
  const files = [
    { name: "types.xsd", bytes: new TextEncoder().encode(imported) },
  ]
  expect(
    validate('<price xmlns="urn:invoices">49.50</price>', main, files)
  ).toEqual({ kind: "valid" })
  expect(validate("<price>49.50</price>", main, files)).toMatchObject({
    kind: "mismatch",
  })
})

it("keeps a useful fallback for engine errors without diagnostic locations", () => {
  vi.spyOn(XsdValidator, "fromDoc")
    .mockImplementationOnce(() => {
      throw new Error("engine stopped")
    })
    .mockImplementationOnce(() => {
      throw new XmlLibError("no diagnostics", [])
    })
  expect(validate("<price>1</price>")).toMatchObject({
    kind: "invalidSchema",
    issues: [{ message: expect.stringContaining("engine stopped") }],
  })
  expect(validate("<price>1</price>")).toMatchObject({
    kind: "invalidSchema",
    issues: [{ message: expect.stringContaining("no diagnostics") }],
  })
})

it("accepts a dependency named schema.xsd and displays uploaded filenames in errors", () => {
  const deps = [
    {
      name: "schema.xsd",
      bytes: new TextEncoder().encode(simpleTypes),
    },
  ]
  const xsd = depends.replace("types.xsd", "schema.xsd")
  expect(validate("<price>1</price>", xsd, deps)).toEqual({ kind: "valid" })
  expect(
    validateXmlSchema({
      xml: "<price>unknown</price>",
      xsd,
      xmlName: "prices.xml",
      xsdName: "invoice.xsd",
      dependencies: deps,
    })
  ).toMatchObject({
    kind: "mismatch",
    issues: [expect.objectContaining({ file: "prices.xml" })],
  })
  expect(
    validateXmlSchema({
      xml: "<price>1</price>",
      xsd: "<unsupported>",
      xsdName: "invoice.xsd",
      dependencies: [],
    })
  ).toMatchObject({
    kind: "invalidSchema",
    issues: [expect.objectContaining({ file: "invoice.xsd" })],
  })
})

it("does not report a match when libxml2 skips an unresolved import", () => {
  const xsd = `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
    <xs:import namespace="urn:types" schemaLocation="types.xsd"/>
    <xs:element name="root"><xs:complexType><xs:sequence>
      <xs:any namespace="urn:types" processContents="lax"/>
    </xs:sequence></xs:complexType></xs:element>
  </xs:schema>`
  const imported = `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema" targetNamespace="urn:types">
    <xs:element name="price" type="xs:decimal"/>
  </xs:schema>`
  const xml = '<root><price xmlns="urn:types">unknown</price></root>'
  expect(validate(xml, xsd)).toEqual({
    kind: "invalidSchema",
    issues: [{ message: "Could not load referenced schema types.xsd" }],
  })
  expect(
    validate(xml, xsd, [
      { name: "types.xsd", bytes: new TextEncoder().encode(imported) },
    ])
  ).toMatchObject({ kind: "mismatch" })
})

it("shows the original filename of an included XSD with percent-encoded path characters", () => {
  const xsd = depends.replace("types.xsd", "shared%20types.xsd")
  const dependencies = [
    { name: "shared types.xsd", bytes: new TextEncoder().encode("<broken>") },
  ]
  const outcome = validate("<price>49.50</price>", xsd, dependencies)
  expect(outcome).toMatchObject({
    kind: "invalidSchema",
    issues: expect.arrayContaining([
      expect.objectContaining({ file: "shared types.xsd" }),
    ]),
  })
})

it("reports imports whose supplied schema declares a different target namespace", () => {
  const xsd = `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
    <xs:import namespace="urn:expected" schemaLocation="types.xsd"/>
    <xs:element name="root" type="xs:string"/>
  </xs:schema>`
  const wrongNamespace =
    '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema" targetNamespace="urn:wrong"/>'
  expect(
    validate("<root>sample</root>", xsd, [
      { name: "types.xsd", bytes: new TextEncoder().encode(wrongNamespace) },
    ])
  ).toEqual({
    kind: "invalidSchema",
    issues: [
      {
        file: "schema.xsd",
        line: 2,
        message: "The target namespace in types.xsd does not match the import.",
      },
    ],
  })
})

it("checks import declarations in attached schemas without requiring unused declarations", () => {
  const main = `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
    <xs:include schemaLocation="types.xsd"/>
    <xs:element name="root" type="xs:string"/>
  </xs:schema>`
  const types = `<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
    <xs:import namespace="urn:unused"/>
    <xs:import namespace="urn:expected" schemaLocation="other.xsd"/>
  </xs:schema>`
  const other =
    '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema" targetNamespace="urn:wrong"/>'
  expect(
    validate("<root>sample</root>", main, [
      { name: "types.xsd", bytes: new TextEncoder().encode(types) },
      { name: "other.xsd", bytes: new TextEncoder().encode(other) },
    ])
  ).toMatchObject({
    kind: "invalidSchema",
    issues: [expect.objectContaining({ file: "types.xsd", line: 3 })],
  })
})
