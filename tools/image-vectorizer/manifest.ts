import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "file-pen-line",
  tags: ["image", "vector", "trace", "svg", "png", "jpg", "webp", "logo"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-optimizer", "svg-viewer", "svg-to-image-converter"],
})
