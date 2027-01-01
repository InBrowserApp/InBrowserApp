import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["text"],
  icon: "phone",
  tags: [
    "Android call history",
    "call log viewer",
    "calls.xml",
    "SMS Backup & Restore",
    "SyncTech",
    "call log to CSV",
    "missed calls",
    "call duration",
    "Excel",
  ],
  relatedTools: [
    "sms-backup-to-csv-converter",
    "csv-editor",
    "csv-to-xlsx-converter",
    "csv-column-redactor",
  ],
})
