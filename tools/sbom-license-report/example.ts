const example = {
  bomFormat: "CycloneDX",
  specVersion: "1.6",
  components: [
    {
      type: "library",
      name: "trail-colors",
      version: "1.4.0",
      purl: "pkg:npm/trail-colors@1.4.0",
      licenses: [{ license: { id: "MIT" } }],
    },
    {
      type: "library",
      name: "trail-icons",
      version: "2.0.3",
      purl: "pkg:npm/trail-icons@2.0.3",
      licenses: [{ license: { id: "MIT" } }],
    },
    {
      type: "library",
      name: "trail-cache",
      version: "3.1.0",
      licenses: [{ expression: "MIT OR Apache-2.0" }],
    },
    {
      type: "library",
      name: "route-helpers",
      version: "0.7.2",
      purl: "pkg:npm/route-helpers@0.7.2",
    },
  ],
}

export function sampleSbom() {
  return new File([JSON.stringify(example)], "trail-notes.cdx.json", {
    type: "application/json",
  })
}
