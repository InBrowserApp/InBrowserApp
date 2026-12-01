import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mail",
  tags: ["email", "eml", "emlx", "msg", "html", "text", "export", "converter"],
  relatedGroups: ["email-files"],
  relatedTools: [
    "email-viewer",
    "email-attachment-extractor",
    "email-to-pdf-converter",
  ],
})
