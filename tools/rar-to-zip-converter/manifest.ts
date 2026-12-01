import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: ["rar", "zip", "archive", "converter"],
  relatedGroups: ["archive-files"],
  relatedTools: ["archive-viewer", "7z-to-zip-converter"],
})
