import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "file-text",
  tags: ["data-uri", "data-url", "file", "converter", "base64", "encoding"],
  relatedGroups: ["data-uris"],
  relatedTools: ["data-uri-to-file-converter"],
})
