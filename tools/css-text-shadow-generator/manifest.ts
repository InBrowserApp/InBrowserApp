import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  icon: "text",
  relatedGroups: ["css-effects"],
  relatedTools: [
    "css-box-shadow-generator",
    "css-gradient-generator",
    "color-picker",
  ],
  tags: [
    "CSS text shadow generator",
    "text-shadow",
    "text glow",
    "layered shadows",
    "typography",
    "CSS effects",
  ],
})
