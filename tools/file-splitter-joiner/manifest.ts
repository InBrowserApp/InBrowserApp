import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "split",
  tags: ["file", "split", "join", "merge", "chunk", "parts", "zip", "001"],
  relatedTools: [
    "file-checksum-verifier",
    "zip-creator",
    "binary-file-comparison",
  ],
})
