import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "list-tree",
  tags: [
    "opml",
    "rss",
    "atom",
    "xml",
    "outline",
    "subscriptions",
    "import",
    "export",
    "editor",
  ],
  relatedGroups: ["opml"],
  relatedTools: ["xml-to-json-converter", "json-to-xml-converter"],
})
