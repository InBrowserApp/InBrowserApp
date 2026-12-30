import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["spreadsheet"],
  icon: "mails",
  tags: [
    "mbox to csv",
    "email headers",
    "mailbox",
    "gmail",
    "google takeout",
    "thunderbird",
    "apple mail",
    "spreadsheet",
    "excel",
  ],
  relatedGroups: ["mailbox-files"],
  relatedTools: [
    "mbox-viewer",
    "email-to-csv-converter",
    "csv-to-xlsx-converter",
  ],
})
