import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "arrow-left-right",
  tags: ["binary", "file", "compare", "diff", "hex", "byte", "offset"],
  relatedGroups: ["file-inspection"],
  relatedTools: ["hex-editor", "file-checksum-verifier"],
})
