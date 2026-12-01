import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["ipv6-addressing"],
  relatedTools: [
    "ipv6-address-to-mac-address-converter",
    "mac-address-to-ipv6-link-local-address-converter",
  ],
  category: "network",
  icon: "network",
  tags: [
    "ipv6",
    "ula",
    "unique-local-address",
    "rfc-4193",
    "fd00",
    "subnet",
    "prefix",
    "network",
    "generator",
  ],
})
