import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "mails",
  relatedGroups: ["email-files"],
  relatedTools: [
    "email-viewer",
    "email-attachment-extractor",
    "csv-to-xlsx-converter",
  ],
  tags: [
    "eml to csv",
    "msg to csv",
    "emlx",
    "outlook",
    "email to excel",
    "email headers",
    "batch",
    "spreadsheet",
    "attachments",
  ],
})
