import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "network",
  icon: "network",
  tags: ["pcap", "pcapng", "wireshark", "tcpdump", "packet capture", "network"],
  relatedTools: ["har-analyzer", "dns-lookup"],
})
