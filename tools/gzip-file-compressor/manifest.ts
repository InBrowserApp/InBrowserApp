import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: ["gzip", "gz", "compress", "file", "deflate", "logs", "offline"],
  relatedGroups: ["archive-files"],
  relatedTools: ["archive-viewer", "zip-creator", "file-checksum-verifier"],
})
