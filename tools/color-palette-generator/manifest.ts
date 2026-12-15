import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  relatedGroups: ["web-colors"],
  relatedTools: [
    "color-contrast-checker",
    "image-palette-extractor",
    "color-picker",
    "color-converter",
  ],
  icon: "palette",
  tags: [
    "color palette generator",
    "color scheme",
    "color harmony",
    "complementary colors",
    "analogous colors",
    "triadic colors",
    "monochromatic",
    "HEX palette",
    "CSS variables",
  ],
})
