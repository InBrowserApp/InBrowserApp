import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["science"],
  icon: "ruler",
  tags: [
    "vertical jump",
    "vertical leap",
    "jump height",
    "flight time",
    "hang time",
    "standing reach",
    "jump reach",
    "video frames",
    "basketball",
    "volleyball",
  ],
  relatedTools: [
    "video-frame-extractor",
    "projectile-motion-calculator",
    "one-rep-max-calculator",
    "unit-converter",
  ],
})
