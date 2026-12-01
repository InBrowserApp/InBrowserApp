import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ip-address-lookup"],
  relatedTools: ["ip-info-lookup", "reverse-ip-lookup"],
  category: "network",
  secondaryCategories: ["geo"],
  icon: "network",
  tags: ["ip", "ipv4", "ipv6", "webrtc", "geolocation", "isp"],
})
