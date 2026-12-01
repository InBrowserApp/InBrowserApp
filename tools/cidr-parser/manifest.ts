import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ip-subnetting"],
  relatedTools: ["ip-range-to-cidr-converter", "cidrs-merger-excluder"],
  category: "network",
  icon: "network",
  tags: ["cidr", "ip", "network", "subnet", "ipv4", "ipv6", "parser"],
})
