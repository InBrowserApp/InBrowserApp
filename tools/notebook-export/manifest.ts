import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: [
    "jupyter",
    "notebook",
    "ipynb",
    "html",
    "markdown",
    "code",
    "export",
    "converter",
  ],
  relatedGroups: ["notebook-document"],
  relatedTools: ["notebook-viewer", "ipynb-to-pdf-converter"],
})
