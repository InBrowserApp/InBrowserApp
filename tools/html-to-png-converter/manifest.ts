import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "file-image",
  tags: ["html", "png", "image", "screenshot", "markup", "css", "converter"],
  relatedGroups: ["html-document"],
  relatedTools: [
    "html-viewer",
    "html-to-pdf-converter",
    "code-screenshot-generator",
  ],
})
