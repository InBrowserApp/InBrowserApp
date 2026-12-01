import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["email-files"],
  relatedTools: ["email-viewer", "dmarc-report-viewer"],
  category: "network",
  icon: "route",
  tags: [
    "email",
    "header",
    "message",
    "received",
    "delivery",
    "smtp",
    "eml",
    "relay",
    "delay",
  ],
})
