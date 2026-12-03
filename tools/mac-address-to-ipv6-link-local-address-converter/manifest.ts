import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipv6-addressing"],
  relatedTools: ["ipv6-ula-generator", "ipv6-address-to-mac-address-converter"],
  category: "network",
  icon: "network",
  tags: [
    "mac",
    "ipv6",
    "eui-64",
    "link-local",
    "network",
    "converter",
    "batch",
    "csv",
  ],
})
