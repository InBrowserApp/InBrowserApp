import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: [
    "web",
    "user-agent",
    "ua",
    "parser",
    "browser",
    "device",
    "os",
    "engine",
  ],
  relatedGroups: ["web-request-inspection"],
  relatedTools: ["cookie-parser", "url-parser-builder"],
})
