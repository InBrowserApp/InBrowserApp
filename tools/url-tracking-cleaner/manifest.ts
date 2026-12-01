import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "link-2",
  tags: [
    "url",
    "link",
    "tracking",
    "UTM",
    "clean",
    "remove",
    "privacy",
    "query parameters",
  ],
  relatedGroups: ["urls"],
  relatedTools: [
    "url-parser-builder",
    "url-component-encoder-decoder",
    "text-redactor",
  ],
})
