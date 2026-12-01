import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "caj",
    "kdh",
    "nh",
    "viewer",
    "reader",
    "paper",
    "document",
    "offline",
  ],
  relatedGroups: ["caj"],
  relatedTools: ["caj-to-pdf-converter"],
})
