import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mail",
  tags: ["msg", "emlx", "eml", "email", "outlook", "apple mail", "convert"],
  relatedGroups: ["email-files"],
  relatedTools: ["email-viewer", "email-attachment-extractor"],
})
