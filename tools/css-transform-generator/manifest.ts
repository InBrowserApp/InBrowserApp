import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "rotate-cw",
  relatedGroups: ["css-effects"],
  relatedTools: [
    "css-cubic-bezier-generator",
    "css-clip-path-generator",
    "css-border-radius-generator",
  ],
  tags: [
    "CSS",
    "CSS transform",
    "transform-origin",
    "rotate",
    "translate",
    "scale",
    "skew",
    "2D transform",
    "generator",
  ],
})
