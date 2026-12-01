import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ip-subnetting"],
  relatedTools: ["cidr-parser", "ip-range-to-cidr-converter"],
  category: "network",
  icon: "network",
  tags: ["cidr", "ip", "network", "merge", "exclude", "ipv4", "ipv6"],
})
