import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "games",
  secondaryCategories: ["device"],
  icon: "gamepad-2",
  relatedGroups: ["display-tests"],
  relatedTools: [
    "edpi-calculator",
    "screen-size-ppi-calculator",
    "aspect-ratio-calculator",
    "tv-size-distance-calculator",
  ],
  tags: [
    "FOV calculator",
    "field of view",
    "horizontal FOV",
    "vertical FOV",
    "hFOV",
    "vFOV",
    "sim racing",
    "ultrawide",
    "aspect ratio",
    "gaming monitor",
  ],
})
