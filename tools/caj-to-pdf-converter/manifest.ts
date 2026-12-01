import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: [
    "caj",
    "kdh",
    "nh",
    "pdf",
    "converter",
    "paper",
    "document",
    "offline",
  ],
  relatedGroups: ["caj"],
  relatedTools: ["caj-viewer"],
})
