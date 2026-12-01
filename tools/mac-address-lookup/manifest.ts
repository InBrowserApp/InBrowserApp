import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["mac-address-lookup"],
  relatedTools: ["mac-address-block-lookup", "mac-address-vendor-lookup"],
  category: "network",
  icon: "network",
  tags: ["mac", "oui", "ieee", "vendor", "manufacturer", "network"],
})
