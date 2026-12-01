import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mails",
  tags: [
    "mbox",
    "mailbox",
    "email",
    "gmail",
    "google takeout",
    "thunderbird",
    "apple mail",
    "archive",
    "conversation",
    "thread",
    "viewer",
  ],
  relatedGroups: ["mailbox-files"],
  relatedTools: ["mbox-to-eml-converter", "pst-viewer"],
})
