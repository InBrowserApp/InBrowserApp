import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["network-ports"],
  relatedTools: ["http-status-code-lookup"],
  category: "network",
  icon: "network",
  tags: ["port", "tcp", "udp", "iana", "reference"],
})
