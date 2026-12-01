import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mail",
  tags: [
    "email",
    "eml",
    "emlx",
    "msg",
    "outlook",
    "mail",
    "viewer",
    "reader",
    "offline",
  ],
  relatedGroups: ["email-files"],
  relatedTools: [
    "email-attachment-extractor",
    "email-content-export",
    "email-to-pdf-converter",
  ],
})
