import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mails",
  tags: [
    "eml",
    "mbox",
    "email",
    "batch",
    "mailbox",
    "archive",
    "thunderbird",
    "apple mail",
  ],
  relatedGroups: ["mailbox-files"],
  relatedTools: ["mbox-viewer", "mbox-to-eml-converter", "email-viewer"],
})
