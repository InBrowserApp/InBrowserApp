import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "file-pen-line",
  tags: [
    "ai",
    "adobe illustrator",
    "artboard",
    "pdf compatible",
    "vector",
    "viewer",
  ],
  relatedTools: ["pdf-viewer", "svg-viewer"],
})
