import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: [
    "ppt",
    "pps",
    "pot",
    "dps",
    "dpt",
    "powerpoint",
    "wps",
    "pdf",
    "presentation",
    "converter",
  ],
  relatedGroups: ["ppt-presentation"],
  relatedTools: ["ppt-viewer"],
})
