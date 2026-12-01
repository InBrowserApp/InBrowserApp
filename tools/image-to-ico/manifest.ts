import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "ico", "favicon", "icon", "converter"],
  relatedGroups: ["favicon-creation"],
  relatedTools: ["favicon-assets-generator", "image-resizer"],
})
