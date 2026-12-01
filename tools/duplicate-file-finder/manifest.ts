import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "layers",
  tags: [
    "duplicate",
    "file",
    "folder",
    "directory",
    "deduplicate",
    "storage",
    "checksum",
  ],
  relatedTools: ["file-checksum-verifier", "zip-creator", "archive-viewer"],
})
