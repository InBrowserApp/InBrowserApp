import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["web"],
  icon: "messages-square",
  tags: [
    "Telegram chat to CSV",
    "Telegram Desktop",
    "Telegram export",
    "result.json",
    "chat history",
    "messages",
    "Excel",
    "group chat",
    "JSON to CSV",
  ],
  relatedTools: [
    "sms-backup-to-csv-converter",
    "whatsapp-chat-viewer",
    "csv-editor",
    "csv-column-redactor",
  ],
})
