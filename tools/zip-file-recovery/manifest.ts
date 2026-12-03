import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: [
    "zip",
    "repair",
    "recover",
    "corrupt zip",
    "damaged archive",
    "truncated download",
  ],
  relatedGroups: ["archive-files"],
  relatedTools: ["archive-viewer", "zip-creator"],
})
