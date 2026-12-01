import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["dns-records"],
  relatedTools: ["dns-zone-file-parser", "dnslink-generator-checker"],
  category: "network",
  icon: "globe",
  tags: ["dns", "domain", "lookup", "doh", "network", "records"],
})
