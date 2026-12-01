import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "split",
  tags: [
    "mbox",
    "eml",
    "email",
    "gmail",
    "google takeout",
    "thunderbird",
    "apple mail",
    "mailbox",
    "split",
    "zip",
  ],
  relatedGroups: ["mailbox-files"],
  relatedTools: ["mbox-viewer", "pst-viewer"],
})
