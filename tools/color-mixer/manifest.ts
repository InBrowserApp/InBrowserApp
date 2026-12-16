import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  relatedGroups: ["web-colors"],
  relatedTools: [
    "color-palette-generator",
    "color-contrast-checker",
    "color-picker",
    "color-converter",
    "css-gradient-generator",
  ],
  icon: "paint-bucket",
  tags: [
    "color mixer",
    "color blender",
    "mix two colors",
    "hex color mixer",
    "rgb blend",
    "CSS color-mix",
    "linear sRGB",
    "tints and shades",
  ],
})
