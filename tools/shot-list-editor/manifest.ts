import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "file-check",
  tags: [
    "shot list",
    "shot list template",
    "shooting checklist",
    "film production",
    "video planning",
    "csv",
  ],
  relatedGroups: ["photography-planning"],
  relatedTools: ["storyboard-editor", "csv-editor"],
})
