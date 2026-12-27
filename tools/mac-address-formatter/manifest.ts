import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "network",
  icon: "network",
  relatedGroups: ["mac-address-lookup"],
  relatedTools: [
    "mac-address-lookup",
    "mac-address-to-ipv6-link-local-address-converter",
    "mac-address-block-lookup",
  ],
  tags: [
    "MAC address",
    "MAC address format converter",
    "Cisco",
    "hexadecimal",
    "colon",
    "hyphen",
    "dotted",
    "batch",
    "48-bit",
  ],
})
