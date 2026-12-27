import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["text"],
  icon: "messages-square",
  tags: [
    "Markdown to Slack",
    "Slack mrkdwn",
    "Block Kit",
    "section block JSON",
    "Slack webhook",
    "GitHub release notes",
  ],
  relatedGroups: ["markdown-publishing"],
  relatedTools: [
    "markdown-previewer",
    "markdown-to-text-converter",
    "markdown-to-html-converter",
    "json-formatter",
  ],
})
