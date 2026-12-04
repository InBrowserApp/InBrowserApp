import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "network",
  icon: "activity",
  tags: [
    "chrome",
    "chromium",
    "netlog",
    "net-export",
    "dns",
    "network log",
    "connection",
  ],
  relatedTools: ["har-analyzer", "pcap-viewer", "dns-lookup"],
})
