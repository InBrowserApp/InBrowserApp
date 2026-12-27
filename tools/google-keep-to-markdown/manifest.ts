import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["text"],
  icon: "list-todo",
  tags: [
    "Google Keep to Markdown",
    "Google Takeout",
    "Keep JSON",
    "Google Keep export",
    "Obsidian",
    "checklists",
    "note migration",
    "Markdown ZIP",
  ],
  relatedTools: [
    "markdown-previewer",
    "markdown-local-link-checker",
    "archive-viewer",
    "chatgpt-to-markdown",
  ],
})
