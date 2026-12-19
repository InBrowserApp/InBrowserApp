import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "circle-dot",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "scientific-calculator",
    "right-triangle-calculator",
    "coordinate-plane-generator",
    "circle-calculator",
  ],
  tags: [
    "unit circle",
    "unit circle chart",
    "trigonometry",
    "radians",
    "degrees",
    "sine",
    "cosine",
    "tangent",
    "special angles",
    "exact values",
  ],
})
