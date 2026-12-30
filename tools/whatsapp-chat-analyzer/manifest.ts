import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["spreadsheet"],
  icon: "messages-square",
  tags: [
    "WhatsApp chat analyzer",
    "WhatsApp statistics",
    "chat stats",
    "message count",
    "group activity",
    "TXT",
    "ZIP",
    "_chat.txt",
  ],
  relatedGroups: ["chat-transcripts"],
  relatedTools: [
    "whatsapp-chat-viewer",
    "whatsapp-chat-to-csv-converter",
    "telegram-chat-to-csv-converter",
  ],
})
