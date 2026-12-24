import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "device",
  secondaryCategories: ["math"],
  relatedGroups: ["display-tests"],
  relatedTools: ["screen-size-ppi-calculator", "aspect-ratio-calculator"],
  icon: "projector",
  tags: [
    "projector",
    "throw distance",
    "throw ratio",
    "projection distance",
    "screen size",
    "home theater",
    "projector placement",
    "zoom",
  ],
})
