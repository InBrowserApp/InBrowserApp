import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["mac-address-lookup"],
  relatedTools: ["mac-address-lookup", "mac-address-block-lookup"],
  category: "network",
  icon: "building-2",
  tags: ["mac", "oui", "vendor", "organization", "manufacturer", "ieee"],
})
