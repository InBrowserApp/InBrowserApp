import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "image",
  tags: [
    "color",
    "converter",
    "hex",
    "rgb",
    "hsl",
    "hsv",
    "hwb",
    "lab",
    "lch",
    "cmyk",
    "css",
  ],
  relatedGroups: ["web-colors"],
  relatedTools: ["color-picker", "color-contrast-checker", "html-color-names"],
})
