import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["image"],
  icon: "braces",
  tags: [
    "SVG to CSS",
    "SVG URL encoder",
    "SVG data URI",
    "background-image",
    "mask-image",
    "percent encoding",
    "inline SVG",
  ],
  relatedGroups: ["svg-processing", "css-effects"],
  relatedTools: ["svg-optimizer", "svg-viewer", "file-to-data-uri-converter"],
})
