import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipv6-addressing"],
  relatedTools: [
    "ipv6-ula-generator",
    "mac-address-to-ipv6-link-local-address-converter",
  ],
  category: "network",
  icon: "network",
  tags: ["ipv6", "mac", "eui-64", "link-local", "network", "converter"],
})
