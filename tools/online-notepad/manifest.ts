import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "file-pen-line",
  relatedTools: ["text-statistics", "markdown-previewer", "rich-text-cleaner"],
  tags: [
    "online notepad",
    "plain text editor",
    "notes",
    "scratchpad",
    "autosave",
    "TXT",
    "memo",
  ],
})
