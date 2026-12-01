import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "workflow",
  tags: [
    "github",
    "actions",
    "workflow",
    "actionlint",
    "yaml",
    "validator",
    "ci",
    "devops",
  ],
  relatedGroups: ["configuration-validation"],
  relatedTools: ["gitignore-generator", "yaml-to-json-converter"],
})
