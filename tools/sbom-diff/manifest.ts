import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-diff",
  tags: [
    "sbom",
    "cyclonedx",
    "spdx",
    "dependencies",
    "software bill of materials",
    "package url",
    "diff",
    "compare",
  ],
  relatedGroups: ["software-supply-chain"],
  relatedTools: ["json-diff-path", "list-comparer"],
})
