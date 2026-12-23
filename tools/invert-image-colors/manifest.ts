import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "blend",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-brightness-contrast",
    "image-color-replacer",
    "image-histogram",
    "css-filter-generator",
  ],
  tags: [
    "invert colors",
    "image negative",
    "invert image",
    "negative photo",
    "reverse colors",
    "invert PNG",
    "invert black and white",
  ],
})
