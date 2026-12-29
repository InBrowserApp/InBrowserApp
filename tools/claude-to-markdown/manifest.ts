import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["text"],
  icon: "messages-square",
  tags: [
    "Claude to Markdown",
    "Claude export",
    "conversations.json",
    "chat history",
    "Obsidian",
    "Anthropic",
    "ZIP",
    "transcript",
    "MD",
  ],
  relatedGroups: ["chat-transcripts"],
  relatedTools: [
    "chatgpt-to-markdown",
    "markdown-previewer",
    "markdown-to-pdf-converter",
    "archive-viewer",
  ],
})
