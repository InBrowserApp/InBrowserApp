import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "ppt",
    "dps",
    "dpt",
    "powerpoint",
    "wps",
    "presentation",
    "template",
    "viewer",
    "reader",
    "offline",
  ],
  relatedGroups: ["ppt-presentation"],
  relatedTools: ["ppt-to-pdf-converter"],
})
