import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "list-tree",
  tags: [
    "sbom",
    "software bill of materials",
    "licenses",
    "licence",
    "license report",
    "license inventory",
    "cyclonedx",
    "spdx",
    "dependencies",
    "csv",
  ],
  relatedGroups: ["software-supply-chain"],
  relatedTools: ["sbom-diff", "csv-editor", "json-formatter"],
})
