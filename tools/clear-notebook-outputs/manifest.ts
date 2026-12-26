import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "eraser",
  tags: ["jupyter", "notebook", "ipynb", "clear", "outputs", "code", "cleanup"],
  relatedGroups: ["notebook-document"],
  relatedTools: [
    "notebook-viewer",
    "notebook-export",
    "ipynb-to-pdf-converter",
  ],
})
