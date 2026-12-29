import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["web", "json"],
  icon: "messages-square",
  tags: [
    "Discord data package",
    "Discord messages to CSV",
    "messages.json",
    "sent messages",
    "DM",
    "channel ID",
    "Excel",
    "ZIP",
  ],
  relatedTools: [
    "telegram-chat-to-csv-converter",
    "whatsapp-chat-to-csv-converter",
    "csv-editor",
    "csv-column-redactor",
  ],
})
