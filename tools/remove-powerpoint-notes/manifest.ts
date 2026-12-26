import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "eraser",
  tags: [
    "powerpoint",
    "pptx",
    "remove speaker notes",
    "delete all notes",
    "presentation",
    "presenter notes",
  ],
  relatedGroups: ["pptx-presentation"],
  relatedTools: [
    "pptx-viewer",
    "pptx-to-markdown-converter",
    "pptx-compressor",
    "ppt-to-pptx-converter",
  ],
})
