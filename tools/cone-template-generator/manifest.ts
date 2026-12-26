import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["pdf"],
  icon: "drafting-compass",
  tags: [
    "cone template",
    "truncated cone",
    "frustum development",
    "cone pattern",
    "lampshade",
    "paper cone",
    "cone net",
    "party hat",
    "tapered sleeve",
    "SVG",
    "PDF",
  ],
  relatedTools: [
    "pdf-tiler",
    "tuck-end-box-dieline-generator",
    "laser-cut-file-checker",
    "volume-calculator",
  ],
})
