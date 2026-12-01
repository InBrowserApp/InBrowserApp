import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "pptx",
    "pptm",
    "potx",
    "potm",
    "ppsx",
    "ppsm",
    "template",
    "slideshow",
    "powerpoint",
    "viewer",
    "reader",
    "document",
    "search",
    "offline",
  ],
  relatedGroups: ["pptx-presentation"],
  relatedTools: ["pptx-to-pdf-converter", "pptx-to-markdown-converter"],
})
