import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["web"],
  icon: "messages-square",
  tags: [
    "Instagram DM",
    "Instagram direct messages",
    "Instagram chat export",
    "message_1.json",
    "JSON to CSV",
    "Excel",
    "chat history",
    "Instagram data download",
  ],
  relatedTools: [
    "instagram-followers-checker",
    "telegram-chat-to-csv-converter",
    "whatsapp-chat-to-csv-converter",
    "csv-column-redactor",
  ],
})
