import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "lock",
  tags: ["chmod", "permission", "unix", "linux", "file", "calculator"],
  relatedGroups: ["file-permissions"],
  relatedTools: ["tldr"],
})
