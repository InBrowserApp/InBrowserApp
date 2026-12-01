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
    "powerpoint",
    "markdown",
    "converter",
    "export",
    "local",
  ],
  relatedGroups: ["pptx-presentation"],
  relatedTools: ["pptx-viewer", "pptx-to-pdf-converter"],
})
