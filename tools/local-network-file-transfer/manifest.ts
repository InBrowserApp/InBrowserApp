import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["peer-file-transfer"],
  relatedTools: ["qr-code-reader", "file-type-detector"],
  category: "network",
  icon: "network",
  tags: [
    "lan",
    "wifi",
    "p2p",
    "webrtc",
    "file",
    "text",
    "transfer",
    "sharing",
    "qr",
  ],
})
