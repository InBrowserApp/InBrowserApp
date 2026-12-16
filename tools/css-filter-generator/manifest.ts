import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  icon: "palette",
  relatedGroups: ["css-effects"],
  relatedTools: [
    "css-transform-generator",
    "css-clip-path-generator",
    "image-brightness-contrast",
  ],
  tags: [
    "CSS filter",
    "image filters",
    "blur",
    "grayscale",
    "hue rotate",
    "invert",
    "sepia",
    "saturate",
    "opacity",
    "generator",
  ],
})
