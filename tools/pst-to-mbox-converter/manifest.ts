import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "mail",
  tags: [
    "pst",
    "mbox",
    "email",
    "outlook",
    "thunderbird",
    "apple mail",
    "archive",
    "migration",
    "converter",
  ],
  relatedGroups: ["mailbox-files"],
  relatedTools: ["pst-viewer", "mbox-viewer", "mbox-to-eml-converter"],
})
