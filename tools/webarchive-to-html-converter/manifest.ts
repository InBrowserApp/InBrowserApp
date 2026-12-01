import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "globe",
  tags: ["safari", "webarchive", "html", "web archive", "offline", "convert"],
  relatedGroups: ["web-archives"],
  relatedTools: ["html-viewer", "warc-viewer"],
})
