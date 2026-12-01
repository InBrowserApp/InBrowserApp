import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-pen-line",
  tags: ["file", "bulk", "batch", "rename", "filename", "number files", "zip"],
  relatedTools: [
    "duplicate-file-finder",
    "zip-creator",
    "file-checksum-verifier",
  ],
})
