import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "braces",
  tags: ["svg", "react", "jsx", "tsx", "converter"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-viewer", "svg-optimizer", "image-vectorizer"],
})
