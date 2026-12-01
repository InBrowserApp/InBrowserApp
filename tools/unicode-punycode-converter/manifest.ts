import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["dns-records"],
  relatedTools: ["dns-lookup"],
  category: "network",
  icon: "network",
  tags: ["dns", "domain", "punycode", "idn", "network"],
})
