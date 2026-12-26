import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "grid-3x3",
  tags: [
    "CSS background pattern generator",
    "repeating gradients",
    "dot grid",
    "diagonal stripes",
    "checkerboard",
    "graph paper",
    "transparent background",
  ],
  relatedGroups: ["css-effects"],
  relatedTools: [
    "css-gradient-generator",
    "color-picker",
    "color-contrast-checker",
  ],
})
