import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "minimize-2",
  tags: ["html", "css", "javascript", "js", "minifier", "minify", "compress"],
  relatedGroups: ["code-formatting"],
  relatedTools: ["prettier-code-formatter", "html-viewer"],
})
