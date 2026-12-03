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
  relatedTools: [
    "similar-photo-finder",
    "file-checksum-verifier",
    "zip-creator",
    "archive-viewer",
  ],
})
