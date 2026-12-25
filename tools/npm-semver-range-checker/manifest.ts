import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "badge-check",
  tags: [
    "npm",
    "SemVer",
    "semantic versioning",
    "version range",
    "node-semver",
    "peer dependencies",
    "package.json",
    "caret",
    "tilde",
    "prerelease",
  ],
  relatedGroups: ["package-dependencies"],
  relatedTools: [
    "json-formatter",
    "sbom-diff",
    "github-actions-workflow-validator",
  ],
})
