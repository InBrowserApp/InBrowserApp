import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mail",
  tags: [
    "email",
    "eml",
    "emlx",
    "msg",
    "mbox",
    "google takeout",
    "attachment",
    "extract",
    "zip",
  ],
  relatedGroups: ["email-files"],
  relatedTools: [
    "email-viewer",
    "email-content-export",
    "email-to-pdf-converter",
  ],
})
