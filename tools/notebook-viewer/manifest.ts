import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["jupyter", "notebook", "ipynb", "code", "document", "viewer"],
  relatedGroups: ["notebook-document"],
  relatedTools: ["notebook-export", "ipynb-to-pdf-converter"],
})
