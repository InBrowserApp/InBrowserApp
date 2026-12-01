import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "globe",
  tags: ["warc", "warc.gz", "web archive", "webpage", "common crawl", "viewer"],
  relatedGroups: ["web-archives"],
  relatedTools: ["webarchive-to-html-converter", "html-viewer"],
})
