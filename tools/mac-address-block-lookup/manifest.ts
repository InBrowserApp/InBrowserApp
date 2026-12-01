import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["mac-address-lookup"],
  relatedTools: ["mac-address-lookup", "mac-address-vendor-lookup"],
  category: "network",
  icon: "blocks",
  tags: ["mac", "oui", "ieee", "block", "prefix", "registry"],
})
