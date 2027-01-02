import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["text"],
  icon: "messages-square",
  tags: [
    "DeepSeek to Markdown",
    "DeepSeek export",
    "conversations.json",
    "chat history",
    "Obsidian",
    "deepseek chat_sessions",
    "ZIP",
    "transcript",
    "MD",
  ],
  relatedGroups: ["chat-transcripts"],
  relatedTools: [
    "chatgpt-to-markdown",
    "claude-to-markdown",
    "markdown-previewer",
    "markdown-to-pdf-converter",
    "archive-viewer",
  ],
})
