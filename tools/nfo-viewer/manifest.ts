import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["nfo", "diz", "ascii art", "cp437", "dos", "utf-8", "viewer"],
  relatedGroups: ["archive-files", "text-log-inspection"],
  relatedTools: ["archive-viewer", "text-log-viewer"],
})
