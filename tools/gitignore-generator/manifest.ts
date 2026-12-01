import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-text",
  tags: ["code", "git", "gitignore", "generator", "template", "github"],
  relatedGroups: ["repository-configuration"],
  relatedTools: ["github-actions-workflow-validator"],
})
