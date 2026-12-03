// @vitest-environment jsdom

import { expect, it } from "vitest"
import m from "./messages/en.json"
import { readLicenseReport, readLicenseReportFile } from "./read"
import { makeCsv } from "./report-csv"

it("groups SPDX licenseDeclared expressions and reports unresolved declarations", () => {
  const report = readLicenseReport(
    JSON.stringify({
      spdxVersion: "SPDX-2.3",
      packages: [
        {
          name: "core",
          versionInfo: "1.2",
          licenseDeclared: "MIT OR Apache-2.0",
          licenseConcluded: "MIT",
          externalRefs: [
            { referenceType: "purl", referenceLocator: "pkg:npm/core@1.2" },
          ],
        },
        {
          name: "optional",
          licenseDeclared: "NOASSERTION",
          licenseConcluded: "Apache-2.0",
          SPDXID: "SPDXRef-optional",
        },
        { name: "unlicensed", licenseDeclared: "NONE" },
        { name: "=1+1" },
      ],
    })
  )

  expect(report.format).toBe("SPDX 2.3")
  expect(report.componentCount).toBe(4)
  expect(report.groups).toMatchObject([
    {
      license: "MIT OR Apache-2.0",
      components: [{ name: "core", version: "1.2" }],
    },
  ])
  expect(
    report.missing.map(({ name, missingValue }) => [name, missingValue])
  ).toEqual([
    ["optional", "NOASSERTION"],
    ["unlicensed", "NONE"],
    ["=1+1", undefined],
  ])
  const csv = makeCsv(report, m)
  expect(csv).toContain(
    "optional,,SPDXRef-optional,NOASSERTION,Missing declaration"
  )
  expect(csv).toContain("core,1.2,pkg:npm/core@1.2,MIT OR Apache-2.0,Recorded")
  expect(csv).toContain('"\'=1+1"')
})

it("finds nested CycloneDX JSON components without using evidence or concluded values", () => {
  const report = readLicenseReport(
    JSON.stringify({
      bomFormat: "CycloneDX",
      specVersion: "1.7",
      metadata: {
        component: {
          name: "root",
          "bom-ref": "root",
          components: [
            { name: "extra", licenses: [{ license: { id: "MIT" } }] },
          ],
        },
      },
      components: [
        { name: "root", "bom-ref": "root" },
        {
          name: "core",
          group: "com.example",
          licenses: [
            {
              license: { name: "Custom License", acknowledgement: "declared" },
            },
            { license: { id: "MIT" } },
            { license: { id: "MIT" } },
            { expression: "GPL-2.0-only", acknowledgement: "concluded" },
          ],
          components: [
            {
              name: "nested",
              evidence: { licenses: [{ license: { id: "MIT" } }] },
              licenses: [
                { license: { id: "MIT", acknowledgement: "concluded" } },
              ],
            },
          ],
        },
      ],
    })
  )
  expect(report.componentCount).toBe(3)
  expect(report.missing.map((item) => item.name)).toEqual(["nested"])
  expect(
    report.groups.map((group) => [
      group.license,
      group.components.map((item) => item.name),
    ])
  ).toEqual([
    ["Custom License", ["com.example/core"]],
    ["MIT", ["com.example/core", "extra"]],
  ])
})

it("reads CycloneDX XML expressions, including the detailed expression attribute", () => {
  const report = readLicenseReport(`
    <bom xmlns="http://cyclonedx.org/schema/bom/1.7"><components>
      <component type="library" bom-ref="lib-1"><name>lib</name><licenses>
        <expression acknowledgement="declared">MIT OR Apache-2.0</expression>
        <expression-detailed expression="BSD-3-Clause AND MIT" acknowledgement="declared"/>
        <license acknowledgement="declared"><id>ISC</id></license>
        <license acknowledgement="concluded"><id>GPL-2.0-only</id></license>
      </licenses></component>
      <component type="library"><name>undocumented</name></component>
    </components></bom>
  `)
  expect(report.format).toBe("CycloneDX 1.7")
  expect(report.groups.map((group) => group.license)).toEqual([
    "BSD-3-Clause AND MIT",
    "ISC",
    "MIT OR Apache-2.0",
  ])
  expect(report.missing.map((item) => item.name)).toEqual(["undocumented"])
})

const accentedXml =
  '<bom xmlns="http://cyclonedx.org/schema/bom/1.6"><components>' +
  "<component><name>été</name><licenses><license><name>licence privée</name>" +
  "</license></licenses></component></components></bom>"

it.each([
  [
    "declared ISO-8859-1",
    Buffer.from(
      `<?xml version="1.0" encoding="ISO-8859-1"?>${accentedXml}`,
      "latin1"
    ),
  ],
  ["UTF-8 BOM", Buffer.from("\ufeff" + accentedXml, "utf8")],
  ["UTF-16LE BOM", Buffer.from("\ufeff" + accentedXml, "utf16le")],
  ["UTF-16BE leading XML", Buffer.from(accentedXml, "utf16le").swap16()],
])("preserves accented text in %s XML", async (_, encoded) => {
  const file = new File([Uint8Array.from(encoded)], "accented.cdx.xml")
  expect(await readLicenseReportFile(file)).toMatchObject({
    groups: [{ license: "licence privée", components: [{ name: "été" }] }],
  })
})

it("rejects invalid UTF-8 instead of replacing unreadable text", async () => {
  const bytes = Uint8Array.from(Buffer.from(accentedXml, "latin1"))
  await expect(
    readLicenseReportFile(new File([bytes], "invalid.cdx.xml"))
  ).rejects.toBeInstanceOf(TypeError)
})

it.each([
  ["{}", "Unsupported SBOM format"],
  ['{"spdxVersion":"SPDX-2.3","packages":{}}', "Invalid SBOM list"],
  ['{"spdxVersion":"SPDX-2.3","packages":[null]}', "Invalid SBOM entry"],
  ['{"spdxVersion":"SPDX-2.3","packages":[{}]}', "Missing component name"],
  [
    '<bom xmlns="http://cyclonedx.org/schema/bom/1.7">',
    "Invalid CycloneDX XML",
  ],
])(
  "rejects an invalid input %s without presenting a report",
  (input, message) => {
    expect(() => readLicenseReport(input)).toThrow(message)
  }
)
