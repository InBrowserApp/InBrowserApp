import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: ["7z", "7zip", "zip", "archive", "converter"],
  relatedGroups: ["archive-files"],
  relatedTools: ["archive-viewer", "rar-to-zip-converter"],
})
