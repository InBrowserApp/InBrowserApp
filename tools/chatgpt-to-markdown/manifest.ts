import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["text"],
  icon: "messages-square",
  tags: [
    "ChatGPT to Markdown",
    "ChatGPT export",
    "conversations.json",
    "chat history",
    "Obsidian",
    "OpenAI",
    "ZIP",
    "transcript",
    "MD",
  ],
  relatedGroups: ["chat-transcripts"],
  relatedTools: [
    "markdown-previewer",
    "markdown-to-pdf-converter",
    "archive-viewer",
  ],
})
