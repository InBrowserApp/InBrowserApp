import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ip-address-lookup"],
  relatedTools: ["my-ip-address", "ip-info-lookup"],
  category: "network",
  icon: "network",
  tags: ["ip", "dns", "ptr", "reverse-dns", "hostname", "network"],
})
