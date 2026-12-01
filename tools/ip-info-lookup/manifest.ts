import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ip-address-lookup"],
  relatedTools: ["my-ip-address", "reverse-ip-lookup"],
  category: "network",
  secondaryCategories: ["geo"],
  icon: "network",
  tags: ["ip", "dns", "domain", "geolocation", "isp", "asn"],
})
