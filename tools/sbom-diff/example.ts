export const examples = {
  before: {
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    components: [
      {
        type: "library",
        name: "chalk",
        version: "5.3.0",
        purl: "pkg:npm/chalk@5.3.0",
      },
      {
        type: "library",
        name: "lodash",
        version: "4.17.21",
        purl: "pkg:npm/lodash@4.17.21",
      },
      {
        type: "library",
        name: "picocolors",
        version: "1.1.1",
        purl: "pkg:npm/picocolors@1.1.1",
      },
    ],
  },
  after: {
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    components: [
      {
        type: "library",
        name: "chalk",
        version: "5.4.1",
        purl: "pkg:npm/chalk@5.4.1",
      },
      {
        type: "library",
        name: "nanoid",
        version: "5.0.9",
        purl: "pkg:npm/nanoid@5.0.9",
      },
      {
        type: "library",
        name: "picocolors",
        version: "1.1.1",
        purl: "pkg:npm/picocolors@1.1.1",
      },
    ],
  },
}
