import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "braces",
  tags: ["code", "screenshot", "image", "svg", "png", "jpeg", "webp", "html"],
  relatedGroups: ["code-presentation"],
  relatedTools: ["prettier-code-formatter"],
})
