import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["dns-records"],
  relatedTools: ["dns-lookup", "spf-record-validator"],
  category: "network",
  icon: "file-text",
  tags: [
    "dns",
    "zone",
    "bind",
    "zone-file",
    "resource-record",
    "ttl",
    "json",
    "parser",
  ],
})
