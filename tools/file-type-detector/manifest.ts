import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "binary",
  tags: [
    "file",
    "file-type",
    "signature",
    "magic-bytes",
    "mime",
    "hex",
    "offline",
  ],
  relatedGroups: ["file-inspection"],
  relatedTools: ["mime-type-lookup", "hex-editor", "archive-viewer"],
})
