import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["document"],
  icon: "messages-square",
  tags: [
    "WhatsApp chat to CSV",
    "WhatsApp to Excel",
    "chat export",
    "TXT to CSV",
    "_chat.txt",
    "WhatsApp ZIP",
    "message history",
    "group chat",
    "Google Sheets",
  ],
  relatedGroups: ["chat-transcripts"],
  relatedTools: [
    "whatsapp-chat-viewer",
    "telegram-chat-to-csv-converter",
    "csv-editor",
    "csv-column-redactor",
  ],
})
