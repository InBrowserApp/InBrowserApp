import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ip-subnetting"],
  relatedTools: ["cidr-parser", "cidrs-merger-excluder"],
  category: "network",
  icon: "network",
  tags: ["ip", "cidr", "network", "range", "ipv4", "ipv6", "subnet"],
})
