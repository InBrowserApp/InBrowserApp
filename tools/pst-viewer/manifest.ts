import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "archive",
  tags: [
    "pst",
    "outlook",
    "email",
    "mailbox",
    "archive",
    "backup",
    "attachment",
    "viewer",
  ],
  relatedGroups: ["mailbox-files"],
  relatedTools: ["mbox-viewer", "email-viewer"],
})
