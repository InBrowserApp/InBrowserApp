import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["email-validator", "url-extractor", "text-line-sorter"],
  icon: "mail",
  tags: [
    "email extractor",
    "extract email addresses from text",
    "email list",
    "remove duplicate emails",
    "recipient list",
    "email finder",
  ],
})
