import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "file-text",
  tags: [
    "data uri",
    "data url",
    "base64",
    "file",
    "converter",
    "decode",
    "mime type",
    "preview",
  ],
  relatedGroups: ["data-uris"],
  relatedTools: ["file-to-data-uri-converter"],
})
