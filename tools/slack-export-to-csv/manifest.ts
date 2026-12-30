import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["json"],
  icon: "messages-square",
  tags: [
    "Slack export to CSV",
    "Slack JSON",
    "workspace ZIP",
    "channel history",
    "thread replies",
    "Excel",
    "messages",
  ],
  relatedTools: [
    "csv-column-redactor",
    "csv-editor",
    "discord-messages-to-csv",
    "json-to-csv-converter",
  ],
})
