// @vitest-environment jsdom
import { expect, it } from "vitest"
import { compareBoms } from "./compare"
import { examples } from "./example"
import { readBom } from "./read"

const json = (data: unknown) => readBom(JSON.stringify(data))
const cdx = (components: unknown[]) =>
  json({ bomFormat: "CycloneDX", specVersion: "1.6", components })

it("finds additions, removals and the numeric upgrade in the example", () => {
  const previous = json(examples.before)
  const next = json(examples.after)
  expect(
    compareBoms(previous.components, next.components).map(
      ({ kind, item, before, after }) => [kind, item.name, before, after]
    )
  ).toEqual([
    ["added", "nanoid", undefined, "5.0.9"],
    ["removed", "lodash", "4.17.21", undefined],
    ["upgraded", "chalk", "5.3.0", "5.4.1"],
  ])
  expect(
    compareBoms(next.components, previous.components).map(({ kind }) => kind)
  ).toEqual(["added", "removed", "downgraded"])
})

it("matches SPDX JSON to namespaced CycloneDX XML by package identity", () => {
  const before = json({
    spdxVersion: "SPDX-2.3",
    SPDXID: "SPDXRef-DOCUMENT",
    documentDescribes: ["SPDXRef-Application"],
    packages: [
      { SPDXID: "SPDXRef-Application", name: "demo", versionInfo: "4" },
      {
        SPDXID: "SPDXRef-Bash",
        name: "bash",
        versionInfo: "NOASSERTION",
        externalRefs: [
          {
            referenceType: "purl",
            referenceLocator:
              "pkg:deb/debian/bash@5.1?distro=bookworm&arch=amd64&checksum=old",
          },
        ],
      },
    ],
  })
  const after = readBom(
    '<cdx:bom xmlns:cdx="http://cyclonedx.org/schema/bom/1.6">' +
      '<cdx:metadata><cdx:component bom-ref="app"><cdx:name>demo</cdx:name><cdx:version>5</cdx:version></cdx:component></cdx:metadata>' +
      '<cdx:components><cdx:component bom-ref="app"><cdx:name>demo</cdx:name>' +
      "<cdx:components><cdx:component><cdx:name>bash</cdx:name><cdx:version>5.2</cdx:version>" +
      "<cdx:purl>pkg:deb/debian/bash@5.2?arch=amd64&amp;checksum=new&amp;distro=bookworm</cdx:purl>" +
      "</cdx:component></cdx:components></cdx:component></cdx:components></cdx:bom>"
  )
  expect([before.format, after.format]).toEqual(["SPDX 2.3", "CycloneDX 1.6"])
  expect(compareBoms(before.components, after.components)).toEqual([
    {
      kind: "upgraded",
      item: {
        id: "pkg:deb/debian/bash?arch=amd64&distro=bookworm",
        purl: "pkg:deb/debian/bash?arch=amd64&distro=bookworm",
        name: "bash",
        version: "5.2",
      },
      before: "5.1",
      after: "5.2",
    },
  ])
})

it("does not invent upgrades when several removed or added versions could be paired", () => {
  const item = (version: string) => ({
    name: "core",
    version,
    purl: "pkg:npm/core@" + version,
  })
  const before = cdx([item("1.0"), item("1.0"), item("2.0"), item("3.0")])
  const after = cdx([item("1.0"), item("4.0"), item("5.0")])
  expect(before.components).toHaveLength(3)
  expect(
    compareBoms(before.components, after.components).map(
      ({ kind, before, after }) => [kind, before, after]
    )
  ).toEqual([
    ["added", undefined, "4.0"],
    ["added", undefined, "5.0"],
    ["removed", "2.0", undefined],
    ["removed", "3.0", undefined],
  ])
})

it("keeps ecosystem and architecture variants separate", () => {
  const before = cdx([
    { name: "demo", purl: "pkg:npm/demo@1" },
    { name: "demo", purl: "pkg:pypi/demo@2" },
    { name: "demo", purl: "pkg:deb/debian/demo@2?arch=amd64" },
  ])
  const after = cdx([
    { name: "demo", purl: "pkg:npm/demo@1" },
    { name: "demo", purl: "pkg:pypi/demo@1" },
    { name: "demo", purl: "pkg:deb/debian/demo@2?arch=arm64" },
  ])
  expect(
    compareBoms(before.components, after.components).map(({ kind, item }) => [
      kind,
      item.id,
    ])
  ).toEqual([
    ["added", "pkg:deb/debian/demo?arch=arm64"],
    ["removed", "pkg:deb/debian/demo?arch=amd64"],
    ["downgraded", "pkg:pypi/demo"],
  ])
})

it("preserves unordered or missing versions and falls back to group and name", () => {
  const previous = json({
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    metadata: {
      component: {
        "bom-ref": "root",
        components: [
          {
            name: "pkg",
            group: "example",
            version: "2025-release",
            purl: "bad purl",
          },
        ],
      },
    },
    components: [
      { "bom-ref": "root", name: "Application", version: "1" },
      { name: "unknown-version" },
    ],
  })
  const next = cdx([
    { name: "pkg", group: "example", version: "2026-snapshot" },
    { name: "unknown-version", version: "1.0" },
  ])
  expect(
    compareBoms(previous.components, next.components).map(
      ({ kind, item, before, after }) => [kind, item.name, before, after]
    )
  ).toEqual([
    ["changed", "example/pkg", "2025-release", "2026-snapshot"],
    ["changed", "unknown-version", undefined, "1.0"],
  ])
})

it("recognizes SPDX document relationships and retains inventories describing several packages", () => {
  const packages = [
    { SPDXID: "SPDXRef-Root", name: "root" },
    { SPDXID: "SPDXRef-Curl", name: "curl", versionInfo: "8.0" },
  ]
  const bom = json({
    spdxVersion: "SPDX-2.2",
    packages,
    relationships: [
      {
        relationshipType: "DESCRIBED_BY",
        spdxElementId: "SPDXRef-Root",
        relatedSpdxElement: "SPDXRef-DOCUMENT",
      },
    ],
  })
  expect(bom.components.map((item) => item.name)).toEqual(["curl"])
  expect(
    json({
      spdxVersion: "SPDX-2.2",
      documentDescribes: ["SPDXRef-Root", "SPDXRef-Curl"],
      packages,
    }).components
  ).toHaveLength(2)
})

it.each([
  '<bom xmlns="http://cyclonedx.org/schema/bom/1.6"><components></bom>',
  "<not-a-bom/>",
  '{"spdxVersion":"SPDX-3.0"}',
  '{"bomFormat":"CycloneDX","specVersion":"1.6","components":[{}]}',
  '{"bomFormat":"CycloneDX"}',
])("rejects unreadable or unsupported SBOM %s", (input) => {
  expect(() => readBom(input)).toThrow(/Invalid|Unsupported|Missing/)
})

it("keeps repositories of generic packages distinct", () => {
  const list = (source: string, version: string) =>
    cdx([
      {
        name: "widget",
        purl:
          "pkg:generic/widget@" +
          version +
          "?vcs_url=" +
          encodeURIComponent("https://github.com/" + source + "/widget"),
      },
    ]).components
  expect(
    compareBoms(list("team-a", "1.0"), list("team-b", "2.0")).map(
      ({ kind }) => kind
    )
  ).toEqual(["added", "removed"])
})

it("uses the normalized PyPI name for identity and excludes a repeated release subject", () => {
  const oldRelease = { name: "App", purl: "pkg:generic/demo@1" }
  const previous = json({
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    metadata: { component: oldRelease },
    components: [oldRelease, { name: "Foo__Bar", purl: "pkg:pypi/Foo__Bar@1" }],
  })
  const next = readBom(
    '<bom xmlns="http://cyclonedx.org/schema/bom/1.6"><metadata><component><name>App</name><purl>pkg:generic/demo@2</purl></component></metadata>' +
      "<components><component><name>App</name><purl>pkg:generic/demo@2</purl></component>" +
      "<component><name>foo-bar</name><purl>pkg:pypi/foo-bar@2</purl></component></components></bom>"
  )
  expect(
    compareBoms(previous.components, next.components).map(({ kind, item }) => [
      kind,
      item.id,
    ])
  ).toEqual([["upgraded", "pkg:pypi/foo-bar"]])
})
