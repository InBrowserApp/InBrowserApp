import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "book-open",
  tags: ["tldr", "command", "cli", "shell", "terminal", "man page"],
  relatedGroups: ["command-line-reference"],
  relatedTools: ["chmod-calculator", "curl-converter"],
})
