import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-encoding"],
  relatedTools: ["text-encoding-converter", "file-to-data-uri-converter"],
  icon: "binary",
  tags: ["base64", "encoding", "decoding", "text", "unicode"],
})
