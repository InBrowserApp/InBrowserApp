import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "database",
  tags: ["s3", "storage", "amazon-s3", "cloudflare-r2", "minio", "files"],
  relatedGroups: ["object-storage"],
  relatedTools: ["file-type-detector"],
})
