import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  icon: "messages-square",
  tags: [
    "SMS Backup & Restore",
    "SMS XML to CSV",
    "Android text messages",
    "MMS",
    "SyncTech",
    "SMS to Excel",
    "message archive",
  ],
  relatedTools: [
    "csv-editor",
    "csv-to-xlsx-converter",
    "xml-to-csv-converter",
    "sms-character-counter",
  ],
})
